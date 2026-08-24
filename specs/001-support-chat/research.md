# Phase 0 Research: Tech Support Chatbot Implementation

## Decision 1: Model Selection and Invocation Architecture

- **Decision**: Use `gemma-4-31B-it` exclusively via `@langchain/google-genai` initialized with `ChatGoogleGenerativeAI({ model: process.env.MODEL_ID })`. Fail immediately with a descriptive startup error if missing or if the value is not `gemma-4-31B-it`.
- **Rationale**: Strict compliance with Principle III and Feature Requirement FR-019. No fallback models or alternative model names are permitted.
- **Alternatives considered**:
  - Hardcoded model name: Rejected because environment variable configuration allows changing endpoint credentials/deployments uniformly across machines without code edits.
  - Runtime fallback to another model: Prohibited by constitution and explicit project constraint.

## Decision 2: Message Formatting and System Prompt Handling for Gemma

- **Decision**: Structure message history into an isolated helper `buildPromptMessages(rules, articles, history, latestUserMessage)` in `server.js`. The installed Google adapter requires alternating user/assistant messages and supports a standalone system representation, but that adapter check does not establish model-specific system-role support. This project therefore always prepends the 6 verbatim behavior rules and retrieved article context into the first `HumanMessage`, then sends alternating human and assistant messages.
- **Rationale**: The first-user-turn format avoids a separate system role for `gemma-4-31B-it`, keeps behavior rules visible, and isolates the compatibility choice in roughly 15 lines of plain JavaScript that can be explained in class.
- **Alternatives considered**:
  - Complex multi-agent or multi-chain LangChain abstractions: Rejected by Principle I & II (Radical Simplicity, Teaching Clarity).
  - External template engines: Rejected to keep dependencies and lines of code within workshop limits.

## Decision 3: Naive Keyword-Based Knowledge Base Retrieval

- **Decision**: Implement retrieval in `server/kb.js` using case-insensitive keyword intersection scoring:
  1. Lowercase user question tokens.
  2. For each of the 6 articles in `kb.js`, count occurrences of article keywords in the user query.
  3. Sort articles descending by score.
  4. Return the top 2 articles if top score > 0; return an empty array if top score is 0.
- **Rationale**: Satisfies FR-006, FR-007, and Principle V without embeddings, vector databases, external network dependencies, or token index build steps.
- **Alternatives considered**:
  - In-memory vector store (HNSWLib/MemoryVectorStore with Google Embeddings): Rejected by Principle VII (Explicit Non-Goals: no vector stores, no embeddings).
  - TF-IDF or external search library: Unnecessary complexity for 6 static articles.

## Decision 4: Web Application Layout and Dev Environment

- **Decision**: Use `tech-support-simple/` root containing:
  - `.env` (API key, model id, port)
  - `server/` (Node.js/Express in `server.js`, articles & search in `kb.js`, `package.json`)
  - `client/` (React + Vite in `src/App.jsx`, `src/App.css`, `package.json`, `index.html`, `vite.config.js`)
  - Two terminals, two `npm install` runs, zero monorepo tooling.
- **Rationale**: Directly implements Principle II (two npm installs, two terminals, no workspaces, plain JavaScript, no backend build step).
- **Alternatives considered**:
  - Monorepo tooling (Turborepo, npm workspaces, pnpm): Rejected by constitution.
  - Next.js fullstack app: Rejected to preserve separation of frontend and backend in simple honest form.

## Decision 5: CORS and Mock Mode Safeguards

- **Decision**: Mount `cors()` middleware unconditionally in `server.js` on startup. Include an environment-toggleable `MOCK_MODE=true` option that returns a deterministic canned reply without calling Google AI Studio if workshop rate limits or connectivity issues arise.
- **Rationale**: Eliminates cross-origin debugging during the live session and provides a zero-latency fallback that preserves the UI and escalation demo.
- **Alternatives considered**:
  - Relying on Vite reverse proxy only: Prone to student configuration errors; direct CORS in Express is simpler and more resilient.
