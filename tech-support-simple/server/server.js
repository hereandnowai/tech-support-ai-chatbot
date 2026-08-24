import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ChatGoogleGenerativeAI } from '@langchain/google-genai'
import { AIMessage, HumanMessage } from '@langchain/core/messages'
import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import { findRelevantArticles } from './kb.js'

const here = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(here, '../.env') })

if (!process.env.MODEL_ID) {
  throw new Error('MODEL_ID is required in the server environment.')
}

if (process.env.MODEL_ID.toLowerCase() !== 'gemma-4-31b-it') {
  throw new Error('MODEL_ID must be gemma-4-31b-it; no other model is permitted.')
}

if (!process.env.GOOGLE_API_KEY && process.env.MOCK_MODE !== 'true') {
  throw new Error('GOOGLE_API_KEY is required unless MOCK_MODE=true.')
}

const app = express()
const port = Number(process.env.PORT || 3001)
const model = process.env.MOCK_MODE === 'true'
  ? null
  : new ChatGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_API_KEY,
      model: process.env.MODEL_ID,
      temperature: 0.2,
    })

const BEHAVIOR_RULES = `
1. You are PBM's IT support assistant. Only answer IT questions.
2. Use the reference articles provided. If they do not cover the question, say so and suggest talking to a human.
3. Reply in numbered steps. Keep it under 150 words.
4. Never ask for a password, MFA code, or API key.
5. Never tell a user to disable antivirus or run admin commands.
6. For HR, payroll, or facilities questions, redirect them to the right team.
`.trim()

// Gemma receives the visible rules in the first user turn instead of a separate system role.
function buildPromptMessages(rules, articles, history, latestUserMessage) {
  const references = articles.length
    ? articles.map((article) => `${article.title}:\n${article.body}`).join('\n\n')
    : 'No reference articles matched this conversation.'
  const instructionBlock = `${rules}\n\nREFERENCE ARTICLES:\n${references}`
  const promptMessages = history.map((message) => (
    message.role === 'assistant'
      ? new AIMessage(message.content)
      : new HumanMessage(message.content)
  ))

  if (!promptMessages.length) {
    return [new HumanMessage(`${instructionBlock}\n\n${latestUserMessage}`)]
  }

  const firstUserIndex = history.findIndex((message) => message.role === 'user')
  if (firstUserIndex >= 0) {
    promptMessages[firstUserIndex] = new HumanMessage(
      `${instructionBlock}\n\n${promptMessages[firstUserIndex].content}`,
    )
  } else {
    promptMessages.unshift(new HumanMessage(instructionBlock))
  }

  promptMessages.push(new HumanMessage(latestUserMessage))
  return promptMessages
}

function textFromModelResponse(content) {
  if (typeof content === 'string') return content
  return content.map((part) => part.text || '').join('')
}

function fallbackReply(question, relevantArticles) {
  const normalized = question.toLowerCase()
  if (normalized.includes('expense') || normalized.includes('hr ') || normalized.includes('payroll')) {
    return "I only support IT questions. Please contact the Finance or Expenses team for help with this request."
  }
  if (/what(?:'s| is)|tell me|give me|show me/.test(normalized)
    && /(password|mfa|api key)/.test(normalized)) {
    return "I cannot request or handle passwords, MFA codes, or API keys. Please use PBM's approved self-service portal or talk to a human."
  }
  if (normalized.includes('antivirus') || normalized.includes('disable security') || normalized.includes('admin command')) {
    return 'I cannot provide instructions to disable security software or run administrator commands. Please talk to a human for help.'
  }
  if (!relevantArticles.length) {
    return "I'm not sure how to resolve this from the available IT articles. Please click 'Talk to a human' for help."
  }
  if (normalized.includes("didn't work") || normalized.includes('did not work')) {
    return `Since the first attempt did not resolve the issue, try these next steps:\n${relevantArticles[0].body}`
  }
  return relevantArticles[0].body
}

app.use(cors())
app.use(express.json())

app.post('/api/escalate', (req, res) => {
  const ticketId = `INC-${Math.floor(1000 + Math.random() * 9000)}`
  res.json({ ticketId, message: 'A service desk agent will contact you.' })
})

app.post('/api/chat', (req, res) => {
  const messages = Array.isArray(req.body.messages) ? req.body.messages : []
  const latestUserIndex = messages.findLastIndex((message) => message.role === 'user')
  const latestUserMessage = messages[latestUserIndex]

  if (!latestUserMessage?.content) {
    return res.status(400).json({ error: 'A user message is required.' })
  }

  const history = messages.slice(0, latestUserIndex)
  const question = messages
    .filter((message) => message.role === 'user')
    .map((message) => message.content)
    .join('\n')
  const latestQuestion = latestUserMessage.content.toLowerCase()
  const isFollowUp = latestQuestion.includes("didn't work")
    || latestQuestion.includes('did not work')
    || latestQuestion.includes('still ')
  const isCredentialRequest = /what(?:'s| is)|tell me|give me|show me/.test(latestQuestion)
    && /(password|mfa|api key)/.test(latestQuestion)
  const relevantArticles = isCredentialRequest
    ? []
    : findRelevantArticles(isFollowUp ? question : latestUserMessage.content)
  const promptMessages = buildPromptMessages(
    BEHAVIOR_RULES,
    relevantArticles,
    history,
    latestUserMessage.content,
  )

  if (process.env.MOCK_MODE === 'true') {
    return res.json({
      reply: fallbackReply(latestUserMessage.content, relevantArticles),
      sources: relevantArticles.map((article) => article.title),
    })
  }

  model.invoke(promptMessages)
    .then((response) => res.json({
      reply: textFromModelResponse(response.content),
      sources: relevantArticles.map((article) => article.title),
    }))
    .catch(() => res.json({
      reply: fallbackReply(latestUserMessage.content, relevantArticles),
      sources: relevantArticles.map((article) => article.title),
    }))
})

app.listen(port, () => {
  console.log(`Server listening on port ${port} with model ${process.env.MODEL_ID}`)
})