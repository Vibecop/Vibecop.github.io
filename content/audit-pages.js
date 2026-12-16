/**
 * The audit landing pages: seven topic pages at the site root and five
 * tool-specific pages under /audits/.
 *
 * Every record is deliberately definition-shaped. `definition` is a
 * self-contained answer to "what is an X audit?" that reads correctly when
 * lifted out of the page on its own, and `checks` is the scope as a flat,
 * extractable list rather than prose. One route renders all of them, so the
 * shape cannot drift page to page.
 */
/* Shared by the pages that carry buying detail, so price, timing and the
   deliverable read the same everywhere they appear. */
const startSection = (heading) => ({
  heading,
  body: [
    "Start with a free 30-minute scoping call: tell us what you built and what worries you, and we tell you which audit fits, or whether you need one at all. Request it through the contact form.",
    "A Focused Audit of one critical workflow starts at $450. The Lite Audit starts at $1,200 and the Full Audit at $2,900. Most audits are delivered in 3–7 business days, depending on codebase size.",
  ],
});

const deliverableSection = (heading) => ({
  heading,
  body: [
    "Every audit ends in a written report, not a scanner export. It opens with a production readiness score and an executive summary a non-technical founder can act on. Each finding then states what it is, what it costs the business, how to fix it and how long the fix takes.",
    "The findings are ordered into a fix roadmap by severity and business impact, so your team, or ours, knows exactly what to do first.",
  ],
  link: {
    href: "/case-studies/legacy-secret-admin-access",
    label: "Read a real audit: one committed secret, admin access to three of four APIs",
  },
});

const priceFaq = (name) => ({
  question: `How much does a ${name} cost?`,
  answer:
    "A Focused Audit of one critical workflow starts at $450. The Lite Audit starts at $1,200 and the Full Audit at $2,900. A free 30-minute scoping call tells you which one you need.",
});

const timingFaq = (name) => ({
  question: `How long does a ${name} take?`,
  answer: "Most audits are delivered in 3–7 business days, depending on codebase size and scope.",
});

export const AUDIT_PAGES = [
  {
    path: "ai-software-audit",
    h1: "Software Audit",
    title: "Software Audit | Independent Technical Review of Your Application",
    description:
      "Independent software audit of your code, architecture, security and infrastructure. Senior engineers verify every finding and rank the fixes. From $450.",
    definition:
      "A software audit is an independent technical review of an application, however it was built. Vibecop evaluates the codebase, architecture, security, database, infrastructure, integrations, reliability and production readiness, then has senior engineers verify and prioritize the findings.",
    checksTitle: "What does a software audit check?",
    checks: [
      { name: "Architecture", detail: "Service boundaries, coupling, and data ownership as they were actually built rather than as they were described." },
      { name: "Authentication", detail: "Session handling, token lifetimes, password and OTP flows, and the reset paths that are usually generated last." },
      { name: "Authorization", detail: "Whether every endpoint checks who is asking, and whether that check happens server-side." },
      { name: "Database security", detail: "Row-level security, tenant isolation, migrations, indexes, and the queries that only work at current data volume." },
      { name: "API security", detail: "Input validation, rate limiting, mass assignment, error verbosity, and CORS policy on every public surface." },
      { name: "Dependencies", detail: "Known CVEs, abandoned packages, and the transitive tree that arrived with the original scaffold." },
      { name: "Secrets", detail: "Where keys live, what is committed, what reaches the client bundle, and whether anything can be rotated." },
      { name: "Infrastructure", detail: "Hosting, networking, storage permissions, environment separation, and backup and restore that has been tested." },
      { name: "Observability", detail: "Logging, error tracking, and alerting, judged by whether an outage would be noticed before a customer reported it." },
      { name: "Performance", detail: "N+1 queries, synchronous work on the request path, payload sizes, and cold-start behaviour." },
      { name: "Scalability", detail: "The load the current design carries, the point it stops carrying, and what changes first." },
      { name: "AI/LLM risks", detail: "Prompt injection, unbounded tool permissions, provider key exposure, cost runaway, and unvalidated model output." },
      { name: "Testing", detail: "Whether the critical paths have any coverage at all, and whether the existing suite would catch a regression." },
      { name: "Deployment", detail: "Build reproducibility, migration safety, rollback, and what happens when a deploy fails halfway." },
      { name: "Maintainability", detail: "Duplication, dead code, inconsistent patterns, and the parts of the codebase no human has read." },
    ],
  },

  {
    path: "ai-code-audit",
    h1: "AI Code Audit",
    title: "AI Code Audit Service | Human-Verified Review of AI-Generated Code",
    description:
      "Senior engineers review AI-generated code line by line for security, logic and scale risks, then hand you a prioritized fix list in 3–7 business days.",
    definition:
      "An AI code audit is an independent line-level review of source code written with AI tools such as Cursor, Claude Code, Lovable, Bolt or Copilot. Vibecop reads the code the way a senior engineer would in review, checking correctness, error handling, data validation, concurrency, duplication and dead paths, and reports what is wrong rather than what merely looks unusual.",
    checksTitle: "What does an AI code audit check?",
    checks: [
      { name: "Correctness", detail: "Logic that passes a demo and fails on the second case: off-by-one bounds, inverted conditions, wrong operator precedence." },
      { name: "Error handling", detail: "Swallowed exceptions, empty catch blocks, and failures that return success to the caller." },
      { name: "Input validation", detail: "Whether untrusted input is validated at the boundary or trusted all the way to the database." },
      { name: "Data integrity", detail: "Missing transactions, partial writes, and multi-step operations with no rollback." },
      { name: "Concurrency", detail: "Race conditions, non-atomic read-modify-write, and shared state assumed to be single-user." },
      { name: "Duplication", detail: "The same logic repeated in four files, each copy drifting separately from the others." },
      { name: "Dead code", detail: "Unreachable branches, unused exports, and abandoned scaffolding left behind by earlier attempts." },
      { name: "Type safety", detail: "`any` escapes, silenced compiler errors, and types that describe an older shape of the data." },
      { name: "API contracts", detail: "Whether the client and server agree on the shape, and whether the response is checked before it is used." },
      { name: "Dependency use", detail: "Libraries pulled in for one line, plus reimplementations of what the standard library already does." },
      { name: "Configuration", detail: "Hardcoded values that change per environment, and defaults that are only safe in development." },
      { name: "Logging", detail: "Personal data and secrets written to logs, and the paths that log nothing at all." },
      { name: "Test quality", detail: "Tests that assert the implementation rather than the behaviour, and suites that pass with the feature deleted." },
      { name: "Readability", detail: "Naming, structure, and comments, judged by whether a new engineer can safely change the file." },
      { name: "Consistency", detail: "Competing patterns for the same job, a common signature of code written quickly by many hands." },
    ],
    sections: [
      {
        heading: "AI code audit vs codebase audit",
        body: [
          "A codebase audit is a line-level review of an application's source code, whoever wrote it. An AI code audit is the same review aimed at code that was generated rather than typed, by Cursor, Claude Code, Copilot, Lovable, Bolt or any other assistant. The checks are the same. What changes is where we expect the problems to be.",
          "AI-generated code usually compiles, passes its own tests and works in a demo. The defects sit in what the prompt never mentioned: the second user, the failed payment, the request that arrives twice, the input nobody validated. Human review catches those because it asks what the code should do, not only what it does.",
        ],
      },
      {
        heading: "Where AI-generated code goes wrong",
        body: [
          "Authorization is the most common critical finding. Assistants write a working login quickly. They are far less reliable at checking, on every endpoint, that the person asking owns the record they asked for.",
          "The next pattern is duplication and drift. Each session solves the problem in front of it, so the same rule ends up implemented three times, slightly differently, and a later fix lands in only one copy. Close behind come swallowed errors, secrets committed during fast iteration, packages added for a single function, and tests that mirror the implementation and still pass when the feature is broken.",
        ],
      },
      deliverableSection("What the AI code audit service delivers"),
      startSection("AI code audit price and timing"),
    ],
    faqs: [
      {
        question: "Can an AI tool audit AI-generated code?",
        answer:
          "It can catch part of it. Scanners and AI reviewers are good at known patterns, such as a vulnerable package or an obvious injection. They are weak at judging whether the code does the right thing for your business, and they report a lot of noise. Vibecop runs automated analysis first, then a senior engineer verifies every finding, removes false positives and adds the problems no tool flags, such as a missing ownership check.",
      },
      {
        question: "Do I need to be technical to commission a code audit?",
        answer:
          "No. Many clients are non-technical founders. The report opens with a plain-language summary and a production readiness score, and every finding states its business impact before its technical detail. On the free 30-minute call we explain which audit fits and what we need from you, which is usually just repository access.",
      },
      {
        question: "Which AI coding tools do you review code from?",
        answer:
          "Cursor, Claude Code, Lovable, Bolt, Replit, v0, Base44 and Copilot, plus the Supabase backends many of them use. Hand-written and mixed codebases are reviewed the same way.",
      },
      priceFaq("AI code audit"),
      timingFaq("AI code audit"),
      {
        question: "Will you fix what the audit finds?",
        answer:
          "If you want us to. We can implement the critical fixes, add tests around the risky paths and stay on as ongoing assurance from $750 a month. Your own team can also work straight from the report.",
      },
    ],
  },

  {
    path: "ai-security-audit",
    h1: "Security Audit",
    title: "Security Audit | Independent Application Security Review",
    description:
      "Application security audit: auth, access control, tenant isolation, secrets and dependencies, ranked by real exploitability, not scanner scores. From $450.",
    definition:
      "A security audit is an independent security review of an application and the infrastructure it runs on. Vibecop maps the threat surface, tests authentication and authorization, inspects secrets handling, database isolation and dependency exposure, and ranks every finding by exploitability and business impact rather than by scanner severity alone.",
    checksTitle: "What does a security audit check?",
    checks: [
      { name: "Threat surface", detail: "Every route, job, webhook, and storage bucket reachable from outside, enumerated rather than assumed." },
      { name: "Authentication", detail: "Session and token handling, expiry, revocation, and the password and OTP flows around them." },
      { name: "Authorization", detail: "Object-level access checks on every endpoint, including the ones the UI never links to." },
      { name: "Tenant isolation", detail: "Whether separation is enforced at the database with row-level security or only by an application filter." },
      { name: "Secrets management", detail: "Committed keys, client-bundled keys, shared credentials, and whether rotation is possible at all." },
      { name: "Injection", detail: "SQL, NoSQL, command, and template injection paths where input reaches an interpreter unescaped." },
      { name: "Rate limiting", detail: "Brute force, credential stuffing, and enumeration protection on login, reset, and OTP endpoints." },
      { name: "Dependency exposure", detail: "Known CVEs in direct and transitive packages, with judgment on which are actually reachable." },
      { name: "Transport and headers", detail: "TLS configuration, CORS policy, CSP, and the security headers a default scaffold usually omits." },
      { name: "File handling", detail: "Upload validation, storage permissions, signed URLs, and path traversal on download." },
      { name: "Data protection", detail: "Encryption at rest and in transit, PII handling, and what ends up in logs and error reports." },
      { name: "LLM attack surface", detail: "Prompt injection, tool permission scope, provider key exposure, and unvalidated model output rendered as trusted." },
      { name: "Infrastructure", detail: "Network exposure, IAM roles, environment separation, and publicly readable buckets." },
      { name: "Audit trail", detail: "Whether privileged actions are logged, and whether the log would survive an incident." },
      { name: "Incident readiness", detail: "Backups, restore testing, key rotation, and a path to revoke access under pressure." },
    ],
  },

  {
    path: "ai-architecture-audit",
    h1: "Complete Architecture Audit",
    title: "Complete Architecture Audit | End-to-End Review of System Architecture",
    description:
      "Architecture audit of your whole system, from data model to deployment. Find what breaks as users and team grow, while changes are still cheap. From $450.",
    definition:
      "A complete architecture audit is an independent review of the structure of a whole system, from data model to deployment. Vibecop maps service boundaries, data ownership, coupling and request paths as they exist in the code, then judges which of them hold as load, team size and feature scope grow, and sequences the changes that are still cheap to make.",
    checksTitle: "What does a complete architecture audit check?",
    checks: [
      { name: "System boundaries", detail: "Where the seams are, whether they follow the domain, and what each component actually owns." },
      { name: "Data ownership", detail: "Which component is the source of truth for each entity, and how many others write to it directly." },
      { name: "Coupling", detail: "Synchronous call chains, shared databases, and the changes that force a change somewhere else." },
      { name: "Request path", detail: "Everything happening inside a request handler that should be behind a queue." },
      { name: "Data model", detail: "Schema design, normalisation, constraints, and the indexes the query patterns require." },
      { name: "Query patterns", detail: "N+1 access, unbounded result sets, and reads that scale with total rows rather than with the page." },
      { name: "State management", detail: "Where state lives, what assumes a single process, and what breaks on a second instance." },
      { name: "Caching", detail: "What is cached, what invalidates it, and whether caching is covering for a missing index." },
      { name: "Background work", detail: "Queues, retries, idempotency, and what happens to a job that fails on the third attempt." },
      { name: "Integrations", detail: "Third-party failure handling, timeouts, and blast radius when a provider is slow rather than down." },
      { name: "Scalability limits", detail: "The concurrency the current design carries, and the first component to fail past it." },
      { name: "Failure modes", detail: "Single points of failure, cascading timeouts, and what degrades versus what stops." },
      { name: "Environments", detail: "Separation between development, staging, and production, and the config that differs between them." },
      { name: "Evolvability", detail: "How expensive the likely next three features are given the current structure." },
      { name: "Documentation drift", detail: "Where the diagram, the README, and the running system disagree." },
    ],
  },

  {
    path: "ai-agent-audit",
    h1: "AI Agent Audit",
    title: "AI Agent Audit | Security and Reliability Review of LLM Agents",
    description:
      "AI agent audit for LLM products in production: prompt injection, tool permissions, cost limits and silent failures, checked by senior engineers. From $450.",
    definition:
      "An AI agent audit is an independent review of a product that runs LLM agents in production. Vibecop examines the prompt and context pipeline, tool permissions, memory and retrieval, output handling, cost and rate limits, evaluation and failure behaviour, and reports where an agent can be manipulated, can act beyond its intended authority, or can fail without anyone noticing.",
    checksTitle: "What does an AI agent audit check?",
    checks: [
      { name: "Prompt injection", detail: "Whether untrusted content (user input, web pages, documents, tool output) can redirect the agent's behaviour." },
      { name: "Tool permissions", detail: "What each tool can reach, whether the scope is least-privilege, and which calls should require confirmation." },
      { name: "Authorization", detail: "Whether the agent acts with the end user's permissions or with a shared privileged identity." },
      { name: "Context handling", detail: "What enters the context window, whose data it belongs to, and how leakage between users is prevented." },
      { name: "Memory and retrieval", detail: "Persistence, tenant scoping in the vector store, and poisoning of stored context." },
      { name: "Output validation", detail: "Model output parsed, rendered, or executed downstream without being checked or escaped." },
      { name: "Loop control", detail: "Step limits, recursion guards, and stopping conditions for an agent that will not converge." },
      { name: "Cost controls", detail: "Per-user and global spend limits, token budgets, and the runaway loop that bills all night." },
      { name: "Rate and quota", detail: "Provider limits, backoff, and behaviour when the model returns 429 mid-task." },
      { name: "Failure behaviour", detail: "What the agent does on a tool error or timeout, and whether it fails closed or invents a result." },
      { name: "Determinism", detail: "Idempotency of side-effecting tools, and duplicate actions on retry." },
      { name: "Evaluation", detail: "Whether there is any regression suite, and whether a prompt change can be shipped safely." },
      { name: "Observability", detail: "Trace capture for runs, tool calls, and token spend, sufficient to reconstruct an incident." },
      { name: "Data retention", detail: "What is sent to the provider, what is logged, retention terms, and PII in prompts." },
      { name: "Human oversight", detail: "Where a person approves an irreversible action, and whether that gate can be bypassed." },
    ],
  },

  {
    path: "ai-production-readiness-audit",
    h1: "Production Readiness Audit",
    title: "Production Readiness Audit | Pre-Launch Review for Software Teams",
    description:
      "Production readiness audit before launch: deployment, rollback, backups, monitoring and security basics, so a real incident is not the test. From $450.",
    definition:
      "A production readiness audit is an independent pre-launch review of an application. Vibecop checks whether the system can be deployed, monitored, recovered and supported by a real team under real load, covering deployment, backups, observability, error handling, security baseline, performance and operational ownership before launch rather than after the first incident.",
    checksTitle: "What does a production readiness audit check?",
    checks: [
      { name: "Deployment", detail: "Reproducible builds, environment configuration, and a deploy that can be repeated by someone else." },
      { name: "Rollback", detail: "A tested path back to the previous version, including database migrations that can be reversed." },
      { name: "Backups", detail: "What is backed up, how often, and whether a restore has ever actually been performed." },
      { name: "Monitoring", detail: "Uptime, latency, and error-rate signals that show a problem before customers do." },
      { name: "Alerting", detail: "Who is paged, for what, and whether the alerts are actionable or already ignored." },
      { name: "Error handling", detail: "User-facing failure states, retry behaviour, and errors currently visible only in a console." },
      { name: "Logging", detail: "Structured logs with enough context to debug an incident, and no secrets or PII inside them." },
      { name: "Load behaviour", detail: "Measured behaviour at expected peak concurrency, and the component that saturates first." },
      { name: "Security baseline", detail: "Auth, access control, secrets, headers, and dependency exposure at a minimum launch standard." },
      { name: "Data safety", detail: "Migrations, constraints, and the destructive operations that have no confirmation or audit trail." },
      { name: "Rate limiting and abuse", detail: "Protection on public endpoints, signup flows, and anything that costs money per call." },
      { name: "Third-party dependence", detail: "Provider outages, quota limits, and degraded-mode behaviour for each integration." },
      { name: "Compliance basics", detail: "Data residency, retention, consent, and deletion requests, where they apply to you." },
      { name: "Runbook", detail: "Documented steps for the failures most likely to happen in the first month." },
      { name: "Ownership", detail: "Who maintains this after launch, and what they need to know that only the original builder currently knows." },
    ],
  },

  {
    path: "vibe-code-audit",
    navLabel: "Vibe Code Audit",
    h1: "Vibe Code Audit: Security, Architecture & Production Readiness",
    title: "Vibe Code Audit & Vibe Coding Security Review | Vibecop",
    description:
      "Vibe coding audit for apps built with Cursor, Lovable, Bolt, Replit or Claude Code. Senior engineers find security and scale risks before launch. From $450.",
    definition:
      "A vibe code audit, also called a vibe code review, is a technical review of an application built using AI coding tools such as Cursor, Claude Code, Lovable, Bolt, Replit, v0, Base44 and Copilot, including its Supabase backend. Vibecop reads the system no one has fully reviewed: the generated architecture, the security defaults, the database schema and the abandoned experiments. It then reports what is safe to ship, what must be fixed first, and what has to be rebuilt.",
    checksTitle: "What does a vibe code audit check?",
    checks: [
      { name: "What is actually there", detail: "A full map of the codebase, including the routes, jobs, and tables nobody remembers asking for." },
      { name: "Security defaults", detail: "Whether the generated auth, access control, and storage rules were ever tightened from their scaffold state." },
      { name: "Access control", detail: "Server-side permission checks, rather than a UI that simply hides the button." },
      { name: "Database design", detail: "Schema, constraints, indexes, and row-level policies against the queries the app really makes." },
      { name: "Secrets", detail: "Keys committed to the repo, shipped in the client bundle, or shared across environments." },
      { name: "Abandoned code", detail: "Half-built features and superseded experiments still reachable in production." },
      { name: "Pattern drift", detail: "Three different ways of doing the same thing, one per session with the AI tool." },
      { name: "Data validation", detail: "Whether anything checks input before it reaches the database." },
      { name: "Error handling", detail: "Failures that surface as a blank screen, a spinner, or a silent success." },
      { name: "Payments and billing", detail: "Webhook verification, idempotency, and price or quantity trusted from the client." },
      { name: "Third-party wiring", detail: "Integrations configured by copy-paste, including the permissions they were granted." },
      { name: "Performance", detail: "Queries and page loads that are fine with test data and not with real data." },
      { name: "Scalability", detail: "Where the current build stops working, expressed in users rather than adjectives." },
      { name: "Testing", detail: "Whether any coverage exists for the paths that take money or delete data." },
      { name: "Handover readiness", detail: "What an engineer joining this codebase would need before they could safely change it." },
    ],
    /* The category is contested and the terms people search are not
       interchangeable, so each variant gets a plainly written answer rather
       than a keyword dropped into existing copy. */
    sections: [
      {
        heading: "What is a vibe coding audit?",
        body: [
          "A vibe coding audit is an independent review of software produced by describing what you want to an AI tool rather than writing the code yourself. The working assumption of the audit is that the code shipped without a senior engineer reading it, because that is what vibe coding means in practice.",
          "That changes what the review looks for. A conventional code review checks the decisions a team made. A vibe coding audit checks the decisions nobody made: the defaults the tool chose, the tables it created, the permissions it granted, and the earlier attempts it left behind when a later prompt took a different approach.",
        ],
      },
      {
        heading: "Vibe coding security audit",
        body: [
          "A vibe code security review concentrates on the part of an AI-built app that fails worst and soonest. AI tools generate working authentication far more reliably than they generate correct authorization, so the login screen usually holds while the endpoint behind it never checks who is asking.",
          "We test vibe coded app security from outside the interface: calling the API directly, querying the database with the public client key, and requesting objects belonging to another account. Then we check what a leak would cost: secrets in the repo or the client bundle, tenant data separated only by an application filter, and audit trails that do not exist yet.",
        ],
      },
      {
        heading: "Common vibe coding security risks",
        body: [
          "Missing permission checks on the server, secrets in the code or browser bundle, weak database rules, and payment webhooks nobody verifies. The checklist below turns each one into a check you can run yourself.",
        ],
      },
      {
        heading: "Vibe coded website audit: testing the live site",
        body: [
          "We also check your deployed site the way an attacker sees it: what the public code exposes, what the API returns to a stranger, and which files open by URL. A vibe coded site audit shows what is exposed today, not only what the code could allow.",
        ],
      },
      {
        heading: "When to run a vibe coded app audit",
        body: [
          "Is your vibe code production ready? Check before you take real user data, before an enterprise customer runs their own security review, and before an investor's technical diligence reads the repo. Each of those three moments puts the codebase in front of someone who did not build it.",
          "Auditing earlier is cheaper. A structural problem found before launch is a week of work; the same problem found after a year of features built on top of it is a rewrite. If you are close to any of those three moments, the audit is worth running now rather than after.",
        ],
      },
      {
        heading: "Stacks we audit",
        body: [
          "We audit apps built with Lovable, Bolt, Replit, v0, Base44, Cursor and Claude Code, and the Supabase backends most of them sit on. Copilot-assisted and hand-written code are covered too.",
        ],
      },
      deliverableSection("What our vibe coding audit services include"),
      {
        heading: "Vibe coded app checklist: 8 checks before launch",
        list: [
          "Every database table has access rules, and the rules check who owns each row.",
          "The server checks permissions. Hidden buttons do not count.",
          "No secret keys in the repo or in the browser code.",
          "Payment webhooks verify their signature.",
          "Private files cannot be opened by guessing a URL.",
          "Signup, password reset and costly endpoints have rate limits.",
          "Backups exist, and someone has tested restoring one.",
          "Errors are logged where your team will see them.",
        ],
      },
      startSection("Price, timing and how to start"),
      {
        heading: "After the audit: we can fix your vibe coded app",
        body: [
          "The audit tells you what to fix. We can also do the fixing: we implement the critical fixes, add tests around the paths that take money or delete data, harden deployment and monitoring, then stay on as ongoing assurance from $750 a month.",
          "Vibecop is based in Pakistan and works with teams worldwide.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is a vibe audit?",
        answer:
          "\"Vibe audit\" is shorthand for a vibe code audit: an independent review of an app built mostly by prompting an AI tool. It checks security, database rules, architecture and production readiness, on the assumption that no senior engineer has read the code yet.",
      },
      {
        question: "Is a vibe code security audit the same as a penetration test?",
        answer:
          "No. A vibe code security audit reviews the code and configuration: access control, database policies, secrets, payments and integrations. Penetration testing actively attacks the running app, and is available as a separately scoped add-on to the Full Audit.",
      },
      {
        question: "Can you audit an app I built without writing any code myself?",
        answer:
          "Yes, that is the most common case. You share the repository or an export of the project and tell us what the app does. The report is written so a non-technical founder can decide what to fix first.",
      },
      {
        question: "When should I get a vibe coding audit?",
        answer:
          "Before you take real user data, before an enterprise customer runs their own security review, and before investor technical diligence. Earlier is cheaper: a structural problem found before launch is a week of work, and after a year of features it is a rewrite.",
      },
      {
        question: "What happens in a vibe coded app audit?",
        answer:
          "Senior engineers review your code, database rules and live app, then give you a written report with a prioritized fix list.",
      },
      priceFaq("vibe code audit"),
      timingFaq("vibe code audit"),
    ],
  },

  {
    path: "audits/cursor",
    h1: "Cursor Code Audit",
    title: "Cursor Code Audit | Independent Review of Cursor-Built Applications",
    description:
      "Cursor code audit for apps built with Cursor's AI agent. We re-read diffs accepted in bulk to find security and consistency risks before launch. From $450.",
    definition:
      "A Cursor code audit is an independent technical review of an application built with Cursor's AI editor and agent. Vibecop reviews the code produced across many agent sessions for security, architecture, data handling and consistency, and reports where large accepted diffs introduced risk that review inside the editor did not catch.",
    checksTitle: "What does a Cursor code audit check?",
    checks: [
      { name: "Large accepted diffs", detail: "Multi-file agent changes that were approved in bulk, re-read line by line." },
      { name: "Pattern consistency", detail: "Competing conventions introduced across sessions with different context in the window." },
      { name: "Rules coverage", detail: "Whether project rules encode the constraints that actually matter, and where generated code ignores them." },
      { name: "Context gaps", detail: "Code written against a partial view of the repo, duplicating logic that already existed elsewhere." },
      { name: "Access control", detail: "Server-side authorization on every route, including ones added late in a session." },
      { name: "Secrets", detail: "Keys in env files, client bundles, and anything committed during rapid iteration." },
      { name: "Dependencies", detail: "Packages added by the agent, their CVEs, and the ones now unused." },
      { name: "Database access", detail: "Query patterns, missing indexes, migrations, and constraints skipped for speed." },
      { name: "Input validation", detail: "Boundary validation on API routes and server actions." },
      { name: "Error handling", detail: "Generated try/catch blocks that log and continue as if nothing failed." },
      { name: "Type safety", detail: "Suppressed errors, `any` escapes, and types that no longer match the data." },
      { name: "Dead code", detail: "Superseded implementations left in the tree after a later session solved it differently." },
      { name: "Test reality", detail: "Whether generated tests assert behaviour or simply mirror the implementation." },
      { name: "Performance", detail: "Request-path work, N+1 access, and payloads that only look fine locally." },
      { name: "Production readiness", detail: "Deployment, monitoring, backups, and rollback for the system as built." },
    ],
  },

  {
    path: "audits/lovable",
    navLabel: "Lovable Audit",
    h1: "Lovable Code & Security Audit",
    title: "Lovable Security Audit & Code Review | Vibecop",
    description:
      "About to launch a Lovable app? We check Supabase RLS, exposed keys, auth and business logic, and give you a prioritized fix plan before real users arrive.",
    definition:
      "A Lovable code audit is an independent Lovable security review and code review of an app generated with Lovable. Vibecop reviews the generated frontend, the backend and database configuration behind it, and the auth and access rules, checking whether data is genuinely protected server-side before the product takes real users, payments, or an enterprise customer.",
    checksTitle: "What does a Lovable security audit check?",
    checks: [
      { name: "Row-level security", detail: "We test your Lovable Supabase RLS policies table by table, so each user can only reach their own data." },
      { name: "Client-side keys", detail: "What the public client key can reach if someone calls the database directly, bypassing your UI." },
      { name: "Server-side authorization", detail: "Permission enforced in the backend rather than by hiding routes in the interface." },
      { name: "Auth flows", detail: "Signup, login, password reset, email confirmation, and session lifetime." },
      { name: "Edge and server functions", detail: "Input validation, secret handling, and authorization inside deployed functions." },
      { name: "Storage rules", detail: "Bucket permissions, public objects, upload validation, and signed URL handling." },
      { name: "Schema design", detail: "Relationships, constraints, indexes, and defaults that no longer suit the data." },
      { name: "Generated integrations", detail: "Payments, email, and third-party wiring, especially webhook verification." },
      { name: "Sensitive data", detail: "PII, tokens, and anything exposed through a table, view, or log the frontend can read." },
      { name: "Input validation", detail: "Validation on the server rather than only in the form component." },
      { name: "Rate limiting", detail: "Protection on signup, reset, and any endpoint that costs money per call." },
      { name: "Performance", detail: "Query patterns and page loads against production-sized data rather than seed data." },
      { name: "Scalability", detail: "The point at which the generated design stops carrying your traffic, in concrete numbers." },
      { name: "Maintainability", detail: "Whether an engineer can take this over and change it safely." },
      { name: "Production readiness", detail: "Backups, monitoring, error visibility, environment separation, and rollback." },
    ],
    sections: [
      {
        heading: "Lovable app security: where Lovable apps fail",
        body: [
          "Most Lovable apps run on Supabase, and the browser talks to the database directly with a public key. That design is safe only if every table has row-level security policies that really restrict access. The failure we see most is a table with RLS switched off, or a policy that checks a user is logged in but not that the row belongs to them, so any signed-in user can read everyone's data by calling the API without the interface.",
          "Other common Lovable security issues include business rules enforced only in React components, edge functions that trust whatever the client sends, payment webhooks that never verify the signature, storage buckets left public, and service-role keys that ended up somewhere the browser can reach.",
        ],
      },
      {
        heading: "Lovable site audit: testing the live app from outside",
        body: [
          "A Lovable website audit reviews the deployed site the way an attacker sees it: what the JavaScript bundle exposes, what the public API returns to an anonymous visitor or to a second account, which stored files can be opened by URL, and which security headers are missing. That shows what is exposed today, not only what the code could allow.",
        ],
      },
      deliverableSection("What you get from a Lovable code audit"),
      {
        heading: "Lovable app due diligence for founders raising money",
        body: [
          "Before an investor's technical team reads your code, get an independent written report showing what is sound, what needs fixing, and how long it will take.",
        ],
      },
      startSection("Lovable security audit price and timing"),
    ],
    faqs: [
      {
        question: "Is my Lovable app secure enough for production?",
        answer:
          "It can be, but not by default. Lovable produces working apps quickly. Whether the data is protected depends on the database policies, functions and keys behind the app, and those are rarely reviewed before launch. An audit tells you which parts are safe to ship and which have to change first.",
      },
      {
        question: "Isn't an automated security scan enough for a Lovable app?",
        answer:
          "A Lovable security scan is a useful first step, but no automated scan can guarantee that an app is secure. A scan flags known patterns, such as RLS switched off on a table. It cannot tell whether a policy that is switched on matches your business rules, whether an edge function checks ownership, or whether a webhook can be replayed. A senior engineer checks those by hand.",
      },
      {
        question: "What access do you need to audit a Lovable app?",
        answer:
          "The code repository (Lovable can sync a project to GitHub) and read access to the backend configuration: schema, policies, functions and storage settings. We agree the exact access on the free scoping call.",
      },
      priceFaq("Lovable security audit"),
      timingFaq("Lovable code audit"),
    ],
  },

  {
    path: "audits/bolt",
    h1: "Bolt App Audit",
    title: "Bolt App Audit | Independent Review of Bolt-Built Applications",
    description:
      "Bolt app audit before real users arrive. We check database rules, exposed keys, auth and deployment, and give you a prioritized fix plan. From $450.",
    definition:
      "A Bolt app audit is an independent technical review of an application built with Bolt. Vibecop reviews the generated stack end to end (frontend, backend, database rules, deployment configuration and integrations) and reports what needs fixing before a prototype that shipped in an afternoon carries real users and real data.",
    checksTitle: "What does a Bolt app audit check?",
    checks: [
      { name: "Prototype-to-production gap", detail: "The defaults that were fine for a demo and are not fine for customers." },
      { name: "Database rules", detail: "Row-level security and tenant isolation on every table the client can reach." },
      { name: "Exposed keys", detail: "API keys and tokens in the client bundle, the repo, or a deployed environment variable." },
      { name: "Server-side authorization", detail: "Access checks that survive someone calling the API without your frontend." },
      { name: "Auth flows", detail: "Session handling, reset paths, and the confirmation steps often left in a default state." },
      { name: "Input validation", detail: "Server-side validation on every write, not just client-side form checks." },
      { name: "Deployment configuration", detail: "Build settings, environment separation, redirects, and function permissions." },
      { name: "Integrations", detail: "Payment, email, and storage wiring, including webhook signature verification." },
      { name: "Dependencies", detail: "Generated package set, known CVEs, and unused weight in the bundle." },
      { name: "Error handling", detail: "Failure states a user actually sees, and errors currently swallowed in the console." },
      { name: "Performance", detail: "Bundle size, render behaviour, and query patterns under real data volume." },
      { name: "Scalability", detail: "Where the generated architecture stops holding, and what changes first." },
      { name: "Observability", detail: "Error tracking and logging sufficient to debug a production incident." },
      { name: "Backups", detail: "Whether data can be restored, and whether that has been tested once." },
      { name: "Maintainability", detail: "Structure, duplication, and how much of the code no human has read." },
    ],
  },

  {
    path: "audits/claude-code",
    h1: "Claude Code Audit",
    title: "Claude Code Audit: Senior Review Before You Ship | Vibecop",
    description:
      "Built it with Claude Code? Senior engineers check security, architecture and scale risks, then hand you a prioritized fix list in 3–7 business days.",
    definition:
      "A Claude Code audit is an independent technical review of a codebase built with Claude Code's agentic workflow. Vibecop reviews the result of many autonomous multi-file sessions, covering architecture, security, tool and MCP configuration, and consistency. It reports where agent-authored changes introduced risk that no human reviewed in full.",
    checksTitle: "What does a Claude Code audit check?",
    checks: [
      { name: "Agent-authored changes", detail: "Multi-file edits accepted in a single session, reviewed properly for the first time." },
      { name: "Project instructions", detail: "Whether CLAUDE.md encodes the real constraints, and where the code contradicts it." },
      { name: "MCP servers and tools", detail: "What connected tools can reach, the credentials they hold, and their trust boundary." },
      { name: "Permission configuration", detail: "Allowed commands, hooks, and automation that can act without a human in the loop." },
      { name: "Secrets", detail: "Credentials in the repo, in environment files, or reachable by an agent session." },
      { name: "Architecture drift", detail: "Structure that evolved session to session without a single owning design." },
      { name: "Duplication", detail: "The same capability implemented more than once because context did not carry across sessions." },
      { name: "Access control", detail: "Server-side authorization on every endpoint, including internal and admin routes." },
      { name: "Input validation", detail: "Trust boundaries validated in code rather than assumed by the prompt." },
      { name: "Database access", detail: "Schema, constraints, indexes, migrations, and destructive operations without guards." },
      { name: "Dependencies", detail: "Packages the agent introduced, their CVEs, and the ones no longer used." },
      { name: "Test quality", detail: "Whether generated tests would fail if the behaviour broke." },
      { name: "Error handling", detail: "Failure paths that log and continue where they should stop." },
      { name: "Performance", detail: "Request-path work, N+1 queries, and cost under real concurrency." },
      { name: "Production readiness", detail: "Deployment, monitoring, backups, rollback, and operational ownership." },
    ],
    sections: [
      {
        heading: "Where Claude Code projects fail",
        body: [
          "Claude Code works across many files in one session, and long sessions produce large diffs that get accepted after a skim. The result is usually a codebase that runs well and that no human has read end to end. Its structure grows session by session, so you find two ways of doing the same job, a helper rewritten because the original was out of context, and a migration a later session quietly worked around.",
          "The security findings follow the pattern of other AI-built code: authorization missing on internal and admin routes, input trusted because the prompt said it would be clean, and secrets in environment files the agent could read. Claude Code projects add one more layer, the agent's own setup: what MCP servers can reach, which commands the permission settings allow, and which hooks run with no human watching.",
        ],
      },
      {
        heading: "What a Claude Code auditor reviews",
        body: [
          "To audit Claude Code work, we review the output, not the prompts. We read the code in the repository today, check it against what CLAUDE.md says the rules are, and test the paths that matter: who can read which record, what happens when a payment fails, and what the system does when two requests arrive at once.",
          "Then we review the agent configuration that will keep changing the code after the audit, so the fixes are not undone in the next session.",
        ],
      },
      deliverableSection("What you get from a Claude Code audit"),
      startSection("Claude Code audit price and timing"),
    ],
    faqs: [
      {
        question: "Can Claude Code audit its own code?",
        answer:
          "It can review code and will find real issues, especially when asked specific questions. What it cannot provide is independence: the model that made a design choice is unlikely to flag that choice as wrong, and it has no view of your business risk. An independent audit has a senior engineer verify every finding and decide what matters most.",
      },
      {
        question: "Is my Claude Code app production ready?",
        answer:
          "Ask four questions. Does every endpoint check who is asking? Is there a tested backup and restore? Would you notice an outage before a customer told you? Could another engineer safely change the code? If any answer is no or unknown, it is not ready yet. The audit answers all four with evidence.",
      },
      {
        question: "Do you review CLAUDE.md, hooks and MCP configuration?",
        answer:
          "Yes. We check whether the project instructions encode the constraints that matter, what each connected MCP server and its credentials can reach, and which commands and hooks can run without a person approving them.",
      },
      priceFaq("Claude Code audit"),
      timingFaq("Claude Code audit"),
    ],
  },

  {
    path: "audits/replit",
    h1: "Replit App Audit",
    title: "Replit App Audit | Independent Review of Replit-Built Applications",
    description:
      "Replit app audit before production traffic. We check secrets, auth, database durability and deployment, and what must change to move hosting. From $450.",
    definition:
      "A Replit app audit is an independent technical review of an application built and hosted on Replit. Vibecop reviews the generated code, the auth and database configuration, secrets handling and deployment setup, and reports what has to change before the project carries production traffic or moves onto infrastructure you own.",
    checksTitle: "What does a Replit app audit check?",
    checks: [
      { name: "Secrets handling", detail: "Keys in code, in the repl, or in a fork, and whether any of them can be rotated." },
      { name: "Auth configuration", detail: "Session handling, provider setup, and access checks on every server route." },
      { name: "Authorization", detail: "Server-side permission enforcement, including admin and internal endpoints." },
      { name: "Database setup", detail: "Schema, constraints, indexes, and whether the storage choice suits the access pattern." },
      { name: "Data durability", detail: "Backups, restore, and what survives a redeploy or a rollback." },
      { name: "Deployment configuration", detail: "Deployment type, environment separation, and configuration that differs from development." },
      { name: "Public exposure", detail: "What is reachable on the public URL, including files, endpoints, and debug routes." },
      { name: "Object storage", detail: "Bucket permissions, upload validation, and public-by-default objects." },
      { name: "Input validation", detail: "Server-side validation on every write path." },
      { name: "Dependencies", detail: "Installed packages, known CVEs, and version pinning for reproducible builds." },
      { name: "Performance", detail: "Cold starts, request-path work, and behaviour under concurrent load." },
      { name: "Scalability", detail: "The traffic the current setup carries, and what has to move when it does not." },
      { name: "Observability", detail: "Logging and error tracking that outlive a single container." },
      { name: "Portability", detail: "What is tied to the platform, and the work required to run this elsewhere." },
      { name: "Production readiness", detail: "Monitoring, alerting, rollback, and operational ownership after launch." },
    ],
  },
];

/* Pages kept live for search but left out of the Audits menu and out of the
   "Other audits" grid on menu pages: the vibe code audit and the tool pages
   under /audits/, which are all flavours of it. */
export const inAuditMenu = ({ path }) => path !== "vibe-code-audit" && !path.startsWith("audits/");

export const AUDIT_PAGE_MAP = Object.fromEntries(
  AUDIT_PAGES.map((page) => [page.path, page]),
);
