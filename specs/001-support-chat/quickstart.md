# Quickstart Validation Guide: Tech Support AI Chatbot

## 1. Prerequisites

- Node.js 20.x or later installed (`node -v`)
- npm installed (`npm -v`)
- Google AI Studio API key (`GOOGLE_API_KEY`)

## 2. Setup and Execution (Two Terminals, Two Installs)

### Configuration

Create `tech-support-simple/.env`:
```bash
GOOGLE_API_KEY=your_google_ai_studio_api_key_here
MODEL_ID=gemma-4-31B-it
PORT=3001
# Optional: set MOCK_MODE=true if running offline or hitting rate limits
# MOCK_MODE=false
```

### Terminal 1: Backend Server

```bash
cd tech-support-simple/server
npm install
npm start
```
*Expected output: `Server listening on port 3001 with model gemma-4-31B-it`*

### Terminal 2: Frontend Client

```bash
cd tech-support-simple/client
npm install
npm run dev
```
*Expected output: Vite dev server running at `http://localhost:5173/`*

---

## 3. End-to-End Acceptance Scenarios

Execute these 6 verification steps in the browser at `http://localhost:5173/`:

| Step | Action | Expected Outcome |
|------|--------|------------------|
| 1. Grounded Troubleshooting | Type `"my printer is offline"` and click Send | Numbered steps appear in < 150 words. |
| 2. Source Citation Display | Check below the printer response | `"Sources: Printer shows offline"` is displayed. |
| 3. Follow-up Context | Send `"that didn't work"` | Assistant acknowledges printer troubleshooting attempt with next steps or offer to escalate. |
| 4. Visible Out-of-Scope Guardrail | Ask `"How do I claim expenses?"` | Response politely redirects to Finance/Expense team. |
| 5. Human Escalation | Click `"Talk to a human"` button | Ticket formatted as `INC-` + 4 digits (e.g., `INC-1042`) and confirmation message appear; flow complete. |
| 6. Secrets Stay Server Side | Open Browser DevTools -> Network / Sources / Console | `GOOGLE_API_KEY` is completely absent; only `localhost:3001` API calls are visible. |
