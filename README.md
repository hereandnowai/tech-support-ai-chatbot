# PBM Tech Support AI Chatbot

> **HERE AND NOW AI** — _"AI is Good"_
> [hereandnowai.com](https://hereandnowai.com)

A grounded, single-page IT support chatbot for a fictional company (PBM), built
**Spec Kit first** — spec → plan → tasks → implementation. Employees describe an
IT problem in plain English and get concise, numbered troubleshooting steps drawn
only from a small built-in knowledge base, with a visible human-handoff escape
hatch.

Used as the hands-on repo for **Day 6** of the GitHub Copilot Expert Track:
AI-assisted testing, PR review, and documentation.

---

## ✨ What it demonstrates

- **Spec-driven development** — every artefact in [specs/001-support-chat/](specs/001-support-chat/)
  (spec, plan, research, data model, tasks, API contract, requirements checklist)
  was produced before the code.
- **Grounded answers, not open-ended chat** — naive keyword retrieval over six IT
  articles; the reply cites the article titles it used, and says "I'm not sure"
  when nothing matches.
- **Guardrails stated in the prompt** — never request a password, MFA code, or API
  key; never advise disabling antivirus or running admin commands; redirect HR,
  payroll, and facilities questions to the right team.
- **A dependable exit** — "Talk to a human" returns a simulated `INC-####`
  reference and ends the flow, so nobody gets trapped in an unhelpful loop.
- **Graceful degradation** — if the model call fails, a deterministic fallback
  reply is served instead of an error, and `MOCK_MODE=true` runs the whole app
  with no API key at all.

## 🏗️ Architecture

```
tech-support-simple/
  server/           Express 5 + LangChain (Google Generative AI)
    server.js       /api/chat and /api/escalate, prompt assembly, fallbacks
    kb.js           6 IT articles + keyword retrieval (top 2 matches)
  client/           React 19 + Vite chat UI
    src/App.jsx     conversation state, sources display, human handoff
specs/001-support-chat/   Spec Kit artefacts (the source of truth)
prd.md                    Original product requirements
run.sh                    Starts backend and frontend together
```

**Model**: `gemma-4-31b-it` via `@langchain/google-genai`. The server refuses to
start with any other `MODEL_ID` — a deliberate constraint of the exercise.

> Gemma has no separate system role, so the behaviour rules and reference
> articles are folded into the first user turn. See `buildPromptMessages()` in
> [server.js](tech-support-simple/server/server.js).

## 🔌 API

| Method | Path            | Purpose                                                    |
| ------ | --------------- | ---------------------------------------------------------- |
| `POST` | `/api/chat`     | `{ messages: [{role, content}] }` → `{ reply, sources[] }`  |
| `POST` | `/api/escalate` | `{}` → `{ ticketId: "INC-4821", message }`                  |

Full request/response examples: [contracts/chat-api.md](specs/001-support-chat/contracts/chat-api.md)

## 📚 Knowledge base

Reset your PBM password · VPN will not connect · Wi-Fi keeps dropping ·
Printer shows offline · Laptop is running slow · Outlook not syncing mail

## 🚀 Getting started

```bash
# 1. Install dependencies
cd tech-support-simple/server && npm install
cd ../client && npm install

# 2. Configure the environment
cd ..
cp .env.example .env        # then fill in GOOGLE_API_KEY

# 3. Start both servers together (from the repo root)
cd ..
./run.sh                    # backend :3001 · frontend :5173
```

Open **http://localhost:5173** and try `my printer is offline`, then follow up
with `that didn't work`.

No API key? Set `MOCK_MODE=true` in `.env` — the app runs entirely on the
deterministic fallback replies.

## 🔒 Configuration

`tech-support-simple/.env` is **never** committed. Required keys:

| Variable         | Required            | Notes                                  |
| ---------------- | ------------------- | -------------------------------------- |
| `GOOGLE_API_KEY` | unless `MOCK_MODE`  | Google AI Studio key                   |
| `MODEL_ID`       | yes                 | must be `gemma-4-31b-it`               |
| `PORT`           | no                  | backend port, defaults to `3001`       |
| `MOCK_MODE`      | no                  | `true` runs without any model calls    |

See [.env.example](tech-support-simple/.env.example).

---

## 📬 Contact

**HERE AND NOW AI** — building AI that is Good.
🌐 [hereandnowai.com](https://hereandnowai.com)

Licensed under the [MIT License](LICENSE).
