# Data Model: Grounded Tech Support Chatbot

## Entities and In-Memory Structures

### 1. Knowledge Base Article (Static Server Data)

Exported statically from `server/kb.js` as an array of 6 articles.

| Attribute | Type | Description |
|-----------|------|-------------|
| `id` | String | Unique slug identifier (e.g., `reset-password`, `printer-offline`) |
| `title` | String | Official display title (e.g., `Reset your PBM password`) |
| `keywords` | Array<String> | Lowercase keywords/phrases matched against user questions |
| `body` | String | Plain-text content with 4-6 sequential steps (~100 words) |
| `link` | String | Workshop-local reference URL (e.g., `#kb-printer-offline`) |

### 2. Chat Message (Client State & API Payload)

Represents a single turn in the conversation session in React state and API payloads.

| Attribute | Type | Description |
|-----------|------|-------------|
| `role` | String | `'user'` or `'assistant'` |
| `content` | String | The message text (numbered steps for assistant, plain text for user) |
| `sources` | Array<String> (optional) | Array of cited article titles attached to assistant responses |
| `feedback` | String (optional) | Optional `'up'` or `'down'` client-side rating (stretch P2) |

### 3. Escalation Ticket (Simulated API Output)

Generated randomly per escalation request; not stored in a database.

| Attribute | Type | Description |
|-----------|------|-------------|
| `ticketId` | String | Incident identifier in format `INC-` + 4 random digits (e.g. `INC-4821`) |
| `message` | String | Standard confirmation: `"A service desk agent will contact you."` |
| `createdAt` | String | ISO timestamp of escalation |

## State Transitions

```mermaid
stateDiagram-v2
    [*] --> Idle: Page Load (Empty State)
    Idle --> Submitting: User sends message
    Submitting --> Thinking: Client renders thinking indicator
    Thinking --> Answered: Server returns reply + sources
    Answered --> Submitting: User sends follow-up
    Answered --> Escalated: User clicks "Talk to a human"
    Idle --> Escalated: User clicks "Talk to a human"
    Escalated --> FlowComplete: Render ticket ID & confirmation (flow ended)
```
