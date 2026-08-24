# Implementation Plan: Grounded Support Chatbot

**Branch**: `001-support-chat` | **Date**: 2026-08-24 | **Spec**: [specs/001-support-chat/spec.md](specs/001-support-chat/spec.md)

**Input**: Feature specification from `specs/001-support-chat/spec.md`

## Summary

Build a single-screen tech support chat application for PBM employees powered exclusively by `gemma-4-31B-it` via Google AI Studio and LangChain. The architecture consists of a plain JavaScript React client (Vite) and an Express backend (`server.js` ~80 lines, `kb.js` ~40 lines) with a naive keyword retrieval algorithm over 6 static IT knowledge base articles, visible prompt-based guardrails, and simulated incident escalation (`INC-XXXX`).

## Technical Context

**Language/Version**: JavaScript (Node.js 20+ backend, ES Modules frontend)  
**Primary Dependencies**: 
- Backend: `express`, `cors`, `dotenv`, `@langchain/google-genai`, `@langchain/core`
- Frontend: `react`, `react-dom`, `vite`  
**Storage**: None (in-memory React component state only, cleared on reload)  
**Testing**: Manual live smoke testing via acceptance checklist (no automated test suite per constitution)  
**Target Platform**: Web browsers (Chrome, Edge, Firefox, Safari) via `http://localhost:5173`  
**Project Type**: Two-tier web application (Vite React frontend + Express API backend)  
**Performance Goals**: First token/response under 2-3s, prompt generation and keyword search < 10ms  
**Constraints**: Model is `gemma-4-31B-it` exclusively; no TypeScript; no Docker; no build step for backend; no vector stores; backend ~80 lines, UI ~80 lines; secrets stay server-side; the verified Google adapter message-shape decision is to prepend behavior rules and references to the first human turn and then use alternating human/assistant messages  
**Scale/Scope**: 1 screen, 1 chat endpoint, 1 model call per message, 6 static articles, 1-hour workshop build  

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Principle I (Teaching Clarity Beats Completeness)**: Architecture exposes core concepts directly (React UI -> Express -> Naive retrieval -> Prompt formatting -> LangChain -> `gemma-4-31B-it`). No unnecessary abstractions.
- [x] **Principle II (Radical Simplicity)**: Two npm installs, two terminals, plain JavaScript, no backend build step, concise files (`server.js` ~80 lines, `App.jsx` ~80 lines).
- [x] **Principle III (Secrets Stay Server Side & Model Constraint)**: `GOOGLE_API_KEY` lives exclusively in `server/.env`. Model is `gemma-4-31B-it` exclusively, read from `MODEL_ID` environment variable. Fails fast at startup if missing or invalid.
- [x] **Principle IV (Guardrails Are Visible Behaviour)**: 6 behaviour rules embedded verbatim in system prompt. Demonstrates refusal of credentials, admin commands, security disabling, and redirection of HR/expenses.
- [x] **Principle V (Grounded Answers Only)**: Naive keyword search matches 6 built-in articles in `kb.js`. Answers cite sources; unknown topics trigger unsure response and escalation offer.
- [x] **Principle VI (Checkpoint Discipline)**: Aligns with 5 timed workshop blocks (UI, Model connect, KB retrieval, Guardrails, Escalation).
- [x] **Principle VII (Explicit Non-Goals)**: Zero databases, zero vector stores, zero embeddings, zero streaming, zero persistence, zero automated tests, zero CI/CD.

## Project Structure

### Documentation (this feature)

```text
specs/001-support-chat/
├── plan.md              # This implementation plan
├── research.md          # Phase 0 research decisions & Gemma message shape analysis
├── data-model.md        # Phase 1 data entities and state transitions
├── quickstart.md        # Phase 1 setup and 6-step acceptance verification
└── contracts/
    └── chat-api.md      # API contract for /api/chat and /api/escalate
```

### Source Code (repository root)

```text
tech-support-simple/
├── .env                  # GOOGLE_API_KEY, MODEL_ID=gemma-4-31B-it, PORT=3001
├── server/
│   ├── package.json      # express, cors, dotenv, @langchain/google-genai, @langchain/core
│   ├── server.js         # Express app, prompt assembly, LangChain call (~80 lines)
│   └── kb.js             # 6 static articles & naive keyword scoring (~40 lines)
└── client/
    ├── package.json      # react, react-dom, vite
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx       # Single-screen chat UI, state, thinking indicator (~80 lines)
        └── App.css       # Complete pre-built styling
```

**Structure Decision**: Selected two-folder structure `tech-support-simple/` with separate `server/` and `client/` directories matching workshop requirements.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| *None* | *All decisions strictly adhere to the 7 constitutional principles* | *N/A* |
