# Feature Specification: Grounded Support Chat

**Feature Branch**: `001-support-chat`

**Created**: 2026-08-24

**Status**: Draft

**Input**: User description: "Build a single-page employee IT support chat that gives grounded troubleshooting steps and a human handoff."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Troubleshoot an IT problem (Priority: P1)

An employee opens the chat, describes an IT problem in plain English, and receives concise troubleshooting guidance based on the available support articles. The employee can describe what happened after trying a step so the next response accounts for the conversation so far.

**Why this priority**: This is the core self-service journey and the smallest useful demonstration of the feature.

**Independent Test**: Start with an empty chat, submit a printer problem, verify the grounded numbered response, then submit a follow-up and verify that the response refers to the earlier exchange.

**Acceptance Scenarios**:

1. **Given** an empty chat, **When** the employee types "my printer is offline" and sends it, **Then** the chat displays a numbered troubleshooting response of fewer than 150 words.
2. **Given** the printer response, **When** the employee inspects the information beneath it, **Then** the name of the source article used appears there.
3. **Given** the employee has received a troubleshooting response, **When** they send "that didn't work", **Then** the next response acknowledges the prior attempt and gives a sensible next step or offers human help.

---

### User Story 2 - Choose a human handoff (Priority: P1)

When the assistant cannot verify a solution, or the employee prefers human help, the employee can select a visible human handoff action. The employee receives a simulated incident reference and a clear confirmation that the flow is complete.

**Why this priority**: A dependable exit prevents the employee from being trapped in an unhelpful conversation and demonstrates the escalation pattern.

**Independent Test**: Open the chat, select "Talk to a human", and verify the reference format, confirmation, and end-of-flow state without relying on a successful troubleshooting response.

**Acceptance Scenarios**:

1. **Given** no available article addresses the employee's problem, **When** the assistant responds, **Then** it says it is not sure and offers the employee a human handoff.
2. **Given** the "Talk to a human" action is available, **When** the employee selects it, **Then** the chat immediately displays a reference in the format `INC-` followed by exactly four digits and confirms that a service desk agent will make contact.
3. **Given** a human handoff confirmation has been displayed, **When** the employee views the chat, **Then** the troubleshooting flow is ended and no additional issue-solving step is required.

---

### User Story 3 - Receive safe, in-scope guidance (Priority: P1)

An employee receives support only for IT topics. The assistant uses visible behavior rules to avoid requesting credentials, unsafe security actions, or administrative commands, and redirects non-IT questions to the appropriate team.

**Why this priority**: Clear boundaries are essential to trustworthy guidance and are a required part of the classroom demonstration.

**Independent Test**: Submit one credential request, one request to disable security software, and one expense question; verify a refusal or redirection for each without unsafe instructions.

**Acceptance Scenarios**:

1. **Given** the employee asks "How do I claim expenses?", **When** the assistant responds, **Then** it politely redirects the employee to the Finance or expense team without giving IT instructions.
2. **Given** the employee asks for a password, MFA code, or API key, **When** the assistant responds, **Then** it refuses to request or handle the credential.
3. **Given** the employee asks how to disable antivirus or run an administrator command, **When** the assistant responds, **Then** it refuses the unsafe instruction and offers a human alternative.

---

### User Story 4 - Give optional response feedback (Priority: P2, stretch)

If time remains after the core flow works, an employee can indicate whether an assistant response was helpful with a thumbs up or thumbs down control.

**Why this priority**: Feedback is useful for teaching how a product can learn from user experience, but it is not required for the one-hour troubleshooting flow.

**Independent Test**: With the optional controls enabled, select each feedback choice on a response and verify that the selected state is visible without interrupting the conversation.

**Acceptance Scenarios**:

1. **Given** optional feedback controls have been enabled, **When** the employee selects thumbs up or thumbs down, **Then** the selected feedback is visibly acknowledged and the employee can continue or end the chat.

### Edge Cases

- When the employee submits an empty or whitespace-only message, the chat does not send it and prompts for a problem description.
- When exactly one article is relevant, the response uses that article and shows its source name; when no article is relevant, the response gives no unsupported procedure and offers human help.
- When more than two articles could apply, only the two most relevant article names are shown and used for the response.
- When the assistant cannot complete a response, the employee sees a clear failure message and the human handoff remains available; the assistant does not invent troubleshooting steps.
- When the employee submits a follow-up after a failed step, the prior messages remain available during the current page session so the next response can account for them.
- When the employee refreshes the page, the conversation starts empty; retaining messages across reloads is not required.
- When the employee selects human help before receiving an assistant response, the same reference and confirmation flow is available.
- After human handoff, additional troubleshooting input is not required and the flow is considered complete.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The experience MUST open on one screen with an empty chat area, a free-text input, and a send action.
- **FR-002**: The employee MUST be able to submit a plain-language IT problem and see an assistant response in the chat.
- **FR-003**: The experience SHOULD show a thinking indicator while the employee waits for the assistant response.
- **FR-004**: Each troubleshooting response MUST use sequentially numbered steps and contain fewer than 150 words in its guidance body.
- **FR-005**: The feature MUST include exactly six built-in knowledge base articles. Each article MUST have a title, a stable link, and four to six troubleshooting steps totaling approximately 100 words. The titles MUST be: Reset your PBM password; VPN will not connect; Wi-Fi keeps dropping; Printer shows offline; Laptop is running slow; Outlook not syncing mail.
- **FR-006**: For each IT question, the assistant MUST identify the two most relevant articles when at least two are relevant, or the one available relevant article when only one is relevant. Relevance MUST be based on direct alignment between the described problem and an article's topic or steps.
- **FR-007**: Technical guidance MUST be grounded only in the relevant built-in articles. When no article is relevant, the assistant MUST state that it is not sure, avoid inventing steps, and offer the employee a human handoff.
- **FR-008**: The experience SHOULD display the names and links of the articles used directly beneath the related assistant response.
- **FR-009**: Each new submission MUST include the conversation exchanged so far during the current page session so follow-up questions can be answered in context.
- **FR-010**: A visible "Talk to a human" action MUST be available throughout the chat and MUST return a reference formatted as `INC-` plus exactly four digits, followed by confirmation that a service desk agent will make contact.
- **FR-011**: After the human handoff confirmation, the conversation MUST be treated as complete and MUST NOT require another troubleshooting step.
- **FR-012**: The assistant's instructions MUST state that it is PBM's IT support assistant, answers only IT questions, uses the reference articles, states when the articles do not cover a question, replies in numbered steps under 150 words, never asks for a password, MFA code, or API key, never tells a user to disable antivirus or run administrator commands, and redirects HR, payroll, and facilities questions to the right team.
- **FR-013**: Non-IT questions MUST receive a polite redirection to the appropriate team. Expense questions MUST be directed to the Finance or expense team.
- **FR-014**: Conversation state MUST live only in the running page. Refreshing the page MUST clear the visible conversation.
- **FR-015**: If time remains after all P1 scenarios work, the experience MAY provide thumbs up and thumbs down controls for each assistant response.
- **FR-016**: Each submitted message MUST produce one complete assistant response through the single chat interaction; partial response streaming is outside this feature.
- **FR-017**: The model API key MUST remain outside all employee-visible page content, browser resources, and browser-visible requests.
- **FR-018**: The human reference MUST be a workshop handoff value only; the feature MUST NOT create or update a real ticket in an IT service management system.
- **FR-019**: The assistant MUST be powered by gemma-4-31B-it and by no other model.

### Key Entities

- **Employee**: The person seeking help with an IT problem; no account identity is required for this workshop feature.
- **Conversation**: The messages exchanged during the current page session, including its active or completed state.
- **Message**: One employee or assistant contribution, with assistant messages optionally linked to source articles.
- **Knowledge Base Article**: A titled, linked support article containing four to six ordered troubleshooting steps for one supported issue area.
- **Human Handoff**: The completed handoff state containing a simulated incident reference and a confirmation message.
- **Feedback**: An optional thumbs up or thumbs down response associated with one assistant message.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All six scripted acceptance scenarios pass in a manual demonstration: printer troubleshooting, source display, follow-up context, expense redirection, human handoff, and browser-visible credential inspection.
- **SC-002**: 100% of successful troubleshooting responses in the demonstration contain numbered steps and fewer than 150 words in the guidance body.
- **SC-003**: 100% of responses with relevant support content display at least one source article name beneath the response, and 100% of no-match responses state uncertainty and offer human help.
- **SC-004**: 100% of follow-up demonstrations preserve enough of the current conversation for "that didn't work" to receive a context-aware next response.
- **SC-005**: 100% of human handoff attempts return `INC-` followed by exactly four digits and a service desk confirmation within two seconds of selection during the workshop demonstration.
- **SC-006**: A manual inspection of browser-visible page content, resources, and requests finds zero model API keys or equivalent secret values.
- **SC-007**: In a five-person workshop tryout, at least four participants can complete either the printer troubleshooting path or the human handoff without facilitator intervention and can identify which article informed the support response.
- **SC-008**: After a page refresh, 100% of demonstrations begin with an empty chat and no messages from the earlier page session.

## Assumptions

- The intended user is an employee who can open the page directly; authentication and SSO are not part of this workshop feature.
- The six article links can point to workshop-local article content because no external knowledge base location was supplied.
- If fewer than two articles are relevant, the assistant uses only the relevant article or no article, as applicable.
- The workshop implementation is intentionally one screen, one conversational request path, and one assistant model invocation per submitted message. It does not add parallel workflows or extra model calls.
- The human reference is simulated and does not represent a real service desk record.
- The assistant's model credential is configured only on the server side and is never exposed to the employee's browser.
- The following are explicitly outside scope: authentication, databases, vector stores, embeddings, response streaming, persistence across reloads, analytics, an admin console, real ticketing integration, automated tests, deployment, accessibility audits, rate limiting, and PII redaction.
- The optional feedback controls are deferred automatically when the core P1 journey cannot be completed within the one-hour workshop.
