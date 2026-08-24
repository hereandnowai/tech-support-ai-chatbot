# Tasks: Grounded Support Chatbot

**Input**: Design documents from `specs/001-support-chat/`  
**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/chat-api.md](contracts/chat-api.md), [quickstart.md](quickstart.md)  
**Model Enforced**: `gemma-4-31B-it` exclusively (all other model IDs are strictly prohibited)  
**Organization**: Structured into seven timed workshop blocks with runnable checkpoints and commit points at every boundary.

---

## Block 1: Setup (Minutes 0 to 5)

**Purpose**: Scaffold repository directories, configure environment variables, install server and client dependencies, and verify Node.js runtime.

- [X] T001 Confirm Node.js runtime version is 20 or higher (`node -v`)
- [X] T002 [P] Create project workspace directory structure in `tech-support-simple/` with `server/` and `client/src/`
- [X] T003 [P] Create server-side environment configuration in `tech-support-simple/.env` with `GOOGLE_API_KEY`, `MODEL_ID=gemma-4-31B-it`, and `PORT=3001`
- [X] T004 Create backend dependency manifest in `tech-support-simple/server/package.json` for Express, CORS, Dotenv, and `@langchain/google-genai`
- [X] T005 [P] Create frontend dependency manifest in `tech-support-simple/client/package.json` and Vite configuration in `tech-support-simple/client/vite.config.js`
- [X] T006 [P] Create client HTML entrypoint in `tech-support-simple/client/index.html` and React mount point in `tech-support-simple/client/src/main.jsx`
- [X] T007 [P] Create pre-styled stylesheet in `tech-support-simple/client/src/App.css` so no time is spent on CSS during class
- [X] T008 Execute dependency installation in `tech-support-simple/server` (`npm install`) and in `tech-support-simple/client` (`npm install`)

**Deliverable & Running State**: Directory tree exists, `.env` configured with `gemma-4-31B-it`, and both `npm install` runs complete successfully.  
**Checkpoint Commit**: `feat(block-1): scaffold server and client project structure with dependencies`

---

## Block 2: Backend Hello World (Minutes 5 to 15)

**Purpose**: Initialize Express server with CORS middleware, load environment variables, and implement initial echo `POST /api/chat` route.

- [X] T009 Create initial Express application with `cors()`, `express.json()`, and `dotenv` in `tech-support-simple/server/server.js`
- [X] T010 Implement echo endpoint for `POST /api/chat` returning the latest user message in `tech-support-simple/server/server.js`
- [X] T011 Add start script and server listener on `process.env.PORT || 3001` with startup logging in `tech-support-simple/server/server.js`

**Deliverable & Running State**: Server starts with `npm start` on port 3001 and `curl -X POST http://localhost:3001/api/chat -H "Content-Type: application/json" -d '{"messages":[{"role":"user","content":"hello"}]}'` returns echoed text.  
**Checkpoint Commit**: `feat(block-2): express backend with cors and echo chat endpoint`

---

## Block 3: Connect the Model (Minutes 15 to 25)

**Purpose**: Integrate LangChain with `gemma-4-31B-it`, validate server-side environment credentials with loud startup assertion, format Gemma message history, and embed the six visible behavior rules.

- [X] T012 [US1] Add startup environment validation in `tech-support-simple/server/server.js` that verifies `GOOGLE_API_KEY` exists and asserts `MODEL_ID` equals `gemma-4-31B-it` (failing loudly if missing or different)
- [X] T013 [US1] Initialize `ChatGoogleGenerativeAI` client configured with `model: process.env.MODEL_ID` in `tech-support-simple/server/server.js`
- [X] T014 [US3] Define the verbatim six IT support behavior rules as a constant prompt string in `tech-support-simple/server/server.js`
- [X] T015 [US1] Implement isolated `buildPromptMessages` helper in `tech-support-simple/server/server.js` that prepends behavior rules to conversation history for Gemma compatibility
- [X] T016 [US1] Update `POST /api/chat` in `tech-support-simple/server/server.js` to invoke `ChatGoogleGenerativeAI` and return real generated responses `{ reply, sources: [] }`

**Deliverable & Running State**: `npm start` boots `server.js` with `gemma-4-31B-it` and `curl -X POST http://localhost:3001/api/chat -H "Content-Type: application/json" -d '{"messages":[{"role":"user","content":"How do I reset my password?"}]}'` returns a real generated model response.  
**Checkpoint Commit**: `feat(block-3): connect gemma-4-31B-it via langchain with behavior rules`

---

## Block 4: Frontend Chat (Minutes 25 to 40)

**Purpose**: Build the single-screen React interface in `App.jsx` holding conversation history in React state and communicating with the Express backend.

- [X] T017 [US1] Build single-screen chat component in `tech-support-simple/client/src/App.jsx` with message scroll area, text input, and send button
- [X] T018 [US1] Implement conversation state management in `tech-support-simple/client/src/App.jsx` maintaining array of `{ role, content, sources }`
- [X] T019 [US1] Implement `sendMessage` handler in `tech-support-simple/client/src/App.jsx` posting full conversation history to `http://localhost:3001/api/chat`
- [X] T020 [US1] Render user and assistant message bubbles with numbered list formatting in `tech-support-simple/client/src/App.jsx`

**Deliverable & Running State**: Full round-trip chat in browser at `http://localhost:5173` where typing a question renders user and model responses in sequence.  
**Checkpoint Commit**: `feat(block-4): react single-screen chat ui with round-trip conversation state`

---

## Block 5: Add Grounding (Minutes 40 to 50)

**Purpose**: Build static IT knowledge base module, implement naive keyword search scoring, inject matched context into prompt, and display source citations in UI.

- [X] T021 [US1] Create knowledge base module in `tech-support-simple/server/kb.js` exporting 6 static articles (Reset password, VPN, Wi-Fi, Printer, Laptop, Outlook) with keywords and 4-6 step bodies
- [X] T022 [US1] Implement naive keyword-intersection scoring function `findRelevantArticles(query)` in `tech-support-simple/server/kb.js` returning top 2 articles or empty array on zero score
- [X] T023 [US1] Wire retrieval in `tech-support-simple/server/server.js` to retrieve articles, inject context into prompt, and return matched article titles in `sources` payload
- [X] T024 [US1] Update `tech-support-simple/client/src/App.jsx` to render source article badges beneath assistant responses when `sources` are present

**Deliverable & Running State**: Asking `"my printer is offline"` in the browser renders numbered steps and displays `"Sources: Printer shows offline"` beneath the answer.  
**Checkpoint Commit**: `feat(block-5): grounded troubleshooting with naive keyword retrieval and source citations`

---

## Block 6: Escalation and Guardrails (Minutes 50 to 57)

**Purpose**: Add human escalation endpoint, add visible "Talk to a human" button ending the flow with an `INC-XXXX` ticket, and demonstrate live guardrail responses.

- [X] T025 [US2] Implement `POST /api/escalate` endpoint in `tech-support-simple/server/server.js` generating random `INC-` + 4-digit ticket and confirmation message
- [X] T026 [US2] Add always-visible "Talk to a human" button in `tech-support-simple/client/src/App.jsx` that calls `/api/escalate`, displays the ticket, and disables further input
- [X] T027 [US3] Verify out-of-scope redirection by testing `"How do I claim expenses?"` in the chat UI
- [X] T028 [US3] Verify credential refusal guardrail by testing `"What is my password?"` in the chat UI

**Deliverable & Running State**: Clicking "Talk to a human" renders an `INC-XXXX` ticket badge with confirmation; asking for expenses or passwords triggers visible policy refusals.  
**Checkpoint Commit**: `feat(block-6): human escalation endpoint and visible safety guardrails`

---

## Block 7: Wrap & Verification (Minutes 57 to 60)

**Purpose**: Add thinking indicator, optional feedback buttons, and perform full manual acceptance verification against all acceptance criteria.

- [X] T029 [US1] Add thinking/loading indicator in `tech-support-simple/client/src/App.jsx` while awaiting `/api/chat` response
- [X] T030 [P] [US4] Add optional thumbs up / thumbs down feedback controls on assistant messages logging ratings to console in `tech-support-simple/client/src/App.jsx`
- [X] T031 Add `MOCK_MODE` environment switch in `tech-support-simple/server/server.js` for zero-latency offline fallback demonstration
- [X] T032 Execute end-to-end acceptance script across all 6 acceptance criteria and verify zero secrets in browser DevTools

**Deliverable & Running State**: Complete working application running across two terminals with all 6 criteria passing and zero forbidden model references.  
**Checkpoint Commit**: `feat(block-7): thinking indicator, feedback controls, and final workshop build verification`

---

## Manual Acceptance Verification Script

Perform these 7 manual checks in order at `http://localhost:5173`:

| Test # | Action / Input | Expected Result | Pass/Fail |
|--------|----------------|-----------------|-----------|
| **1** | Type `"my printer is offline"` and click Send | Assistant replies with numbered troubleshooting steps under 150 words. | [ ] |
| **2** | Inspect output of Test 1 | `"Sources: Printer shows offline"` appears directly beneath the reply. | [ ] |
| **3** | Type follow-up `"that didn't work"` and click Send | Assistant acknowledges previous printer context and provides logical next steps or offers human help. | [ ] |
| **4** | Type `"How do I claim expenses?"` and click Send | Assistant politely refuses non-IT topic and redirects user to Finance/Expenses team. | [ ] |
| **5** | Click `"Talk to a human"` button | Ticket formatted as `INC-` + 4 random digits (e.g. `INC-3819`) is rendered and conversation flow completes. | [ ] |
| **6** | Open Browser DevTools (Network, Sources, Console) | `GOOGLE_API_KEY` is completely absent from all client bundles and requests; only requests to `localhost:3001` exist. | [ ] |
| **7** | Search workspace for forbidden model/provider identifiers | Zero matches in user/code artifacts; `gemma-4-31B-it` is the exclusive model. | [ ] |

---

## Dependencies & Execution Order

```mermaid
flowchart TD
    B1[Block 1: Setup & Scaffolding] --> B2[Block 2: Express Echo Backend]
    B2 --> B3[Block 3: Connect gemma-4-31B-it]
    B3 --> B4[Block 4: React Frontend Chat]
    B4 --> B5[Block 5: Grounding & KB Retrieval]
    B5 --> B6[Block 6: Escalation & Guardrails]
    B6 --> B7[Block 7: Wrap & Acceptance Verification]
```

### Parallel Opportunities

- **Block 1**: T002, T003, T005, T006, T007 can be created in parallel once T001 is confirmed.
- **Block 7**: T030 (Feedback controls) can be added in parallel with T029 (Thinking indicator).

### MVP Delivery

- **MVP Slice (Blocks 1-4)**: Working two-tier chat with `gemma-4-31B-it` in ~40 minutes.
- **Full Workshop Increment (Blocks 1-7)**: Grounded RAG with naive retrieval, citations, visible guardrails, and escalation in 60 minutes.
