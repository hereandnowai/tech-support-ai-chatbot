# tech-support-ai-chatbot Constitution

<!--
Sync Impact Report
- Version change: 1.0.0 -> 1.1.0 (amendment to Principle III).
- Modified principles:
	- III. Secrets Stay Server Side -> III. Secrets Stay Server Side (mandates gemma-4-31B-it exclusively, environment-variable configuration, strict violation rejection)
- Added sections: None.
- Removed sections: None.
- Follow-up TODOs: None.
-->

## Core Principles

### I. Teaching Clarity Beats Completeness

The project MUST present the chat UI, LLM orchestration, retrieval grounding,
guardrails, and escalation in their simplest honest form. Each implementation
MUST expose the teaching pattern directly. A robustness measure MUST be rejected
when it hides the lesson or cannot be explained within the workshop. The one-hour
audience must see why each part exists, not production plumbing that obscures it.

### II. Radical Simplicity

The workshop setup MUST require exactly two npm install commands and two terminal
sessions. The project MUST use plain JavaScript only; TypeScript, Docker,
monorepo workspaces, and a backend build step are prohibited. The backend MUST
run directly under Node.js. Server logic and UI logic MUST each target roughly
80 lines. No abstraction layer may be introduced unless that abstraction is the
subject of the lesson. These limits keep the complete build understandable and
finishable in sixty minutes.

### III. Secrets Stay Server Side

The model API key MUST exist only in a server-side `.env` file. It MUST NOT be
included in browser source, client fetch calls, browser bundles, logs, or any
value observable through DevTools. The frontend MUST communicate with the local
server rather than the model provider directly. The project uses gemma-4-31B-it
exclusively. The model identifier MUST be read from an environment variable so
one configuration edit updates every machine without changing application code.
Substituting any other model is a constitution violation that MUST be rejected
in review.

### IV. Guardrails Are Visible Behaviour

The system prompt MUST contain the AI behaviour rules in readable, verbatim
text. The assistant MUST refuse credential requests, MUST refuse instructions
to disable security software, MUST refuse instructions that require
administrator commands, MUST stay within IT support topics, and MUST redirect
HR, payroll, and facilities questions to the correct team. No guardrail may
exist only in hidden configuration or an opaque helper. The live build MUST
demonstrate at least one refusal and one out-of-scope redirect so students can
observe the rule taking effect.

### V. Grounded Answers Only

The assistant MUST ground technical replies in the small built-in knowledge base;
it MUST NOT present unsupported model knowledge as PBM procedure. Every answer
that uses an article MUST show the article title and link to the user. When the
retrieved articles do not cover the question, the assistant MUST say that it
cannot verify an answer and MUST point the user to a human. It MUST NOT invent
troubleshooting steps. The article display makes retrieval and its limits
visible in the classroom.

### VI. Checkpoint Discipline

The build MUST be divided into timed blocks. At every block boundary, the
repository MUST be in a running state and MUST have a working commit. A valid
checkpoint includes the command needed to start the app and the behavior
completed in that block. A student who falls behind MUST be able to copy the
next checkpoint and rejoin without reconstructing hidden intermediate work.

### VII. Explicit Non-Goals

The project MUST NOT include authentication or SSO, any database, vector stores,
embeddings, response streaming, conversation persistence across page reloads,
analytics, an admin console, real ticketing integration, automated tests,
deployment pipelines, accessibility audits, rate limiting, or PII redaction.
A generated plan, task, or code change that introduces any excluded item MUST
be moved to a follow-on session and MUST NOT expand this workshop. This list is
an intentional teaching boundary, not a backlog to be implemented during the
one-hour build.

## Classroom Scope

This constitution governs a one-hour live build for a workshop audience. It
describes a runnable teaching slice, not a production system and not a claim of
production readiness. The implementation consists of a small React chat UI and
a Node.js/Express server with a model call, a built-in knowledge base, visible
guardrails, and a human escalation path.

Escalation is a visible action or handoff message that tells the user to contact
a human. It MUST NOT create a real ITSM ticket. Any omitted production concern
MUST be named as outside the workshop scope rather than silently implied to be
solved.

## Build Workflow

The instructor MUST use these time boxes and preserve a working checkpoint at
each boundary:

1. Minutes 0-10: create the React chat UI and Express endpoint.
2. Minutes 10-25: connect the server to the model using server-side environment
	 variables.
3. Minutes 25-40: add the built-in knowledge base, retrieval, and citations.
4. Minutes 40-50: add the visible guardrails and out-of-scope redirects.
5. Minutes 50-60: add the human escalation path, run a manual smoke check, and
	 create the final working commit.

If a feature cannot be implemented and explained inside its time box, it MUST
be deferred. The instructor MUST favor a smaller running example over an
unfinished feature list.

## Governance

This constitution is the authority for workshop scope. Any proposed change MUST
be evaluated by asking whether a student can understand and finish it inside
sixty minutes. If the answer is no, the change belongs in a follow-on session.

**Amendment procedure**: A proposed amendment MUST name the affected principle,
explain its teaching value, state its time and checkpoint impact, and confirm
that it does not reintroduce an explicit non-goal. The constitution MUST be
updated with a new Sync Impact Report before related plans or code are changed.

**Versioning policy**: The constitution uses semantic versioning. MAJOR is for
removing or redefining a principle or changing the workshop boundary. MINOR is
for adding a principle or materially expanding a section. PATCH is for
clarifications, wording changes, and typo fixes. The initial constitution is
version 1.0.0.

**Compliance review**: Before the live build and at every checkpoint, the
instructor or project owner MUST verify that the app runs, secrets remain on the
server, the model is gemma-4-31B-it exclusively, guardrails are visible in the
system prompt, grounded responses show their articles, escalation remains
non-integrated, and no explicit non-goal has been added. Manual review is
sufficient; automated tests are outside scope.

**Version**: 1.1.0 | **Ratified**: 2026-08-24 | **Last Amended**: 2026-08-24
