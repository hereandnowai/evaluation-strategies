# Practical Task: AI Agent System Design

## Scenario

You are building an **AI-powered research assistant agent** for a venture capital (VC) firm. The agent needs to:

1. **Monitor** news sources, SEC filings, and industry reports for relevant updates about portfolio companies
2. **Analyze** incoming information and determine relevance and urgency
3. **Generate** investment briefings summarizing key developments
4. **Take actions** — send alerts to partners, update the internal CRM, schedule follow-up research
5. **Respond** to partner queries like "What happened with Company X this week?" or "Find me companies in the AI infrastructure space with Series B funding"

### Technical Constraints

- Must process **500+ articles/day** from 20+ news sources
- Must integrate with **internal CRM** (REST API), **email system**, and **Slack**
- Partners ask **ad-hoc questions** via Slack that require real-time research
- Must maintain a **memory** of past research and conversations
- Actions like sending emails or updating CRM must have **human approval** for high-stakes operations
- Must handle **multi-step research tasks** (e.g., "Research the competitive landscape for Company X's market and prepare a briefing")

---

## Task for Candidate

> "Design the complete agent architecture for this system. Show me the agent components, tool interfaces, orchestration flow, and safety mechanisms. You have 15 minutes."

---

## Evaluation Criteria

### Must-Cover Areas

| Area | What to Look For |
|------|-----------------|
| **Agent Architecture** | Single agent vs. multi-agent? How are responsibilities divided? |
| **Tool Definitions** | What tools does the agent have? How are interfaces defined? |
| **Orchestration** | How are multi-step tasks coordinated? What framework? |
| **Memory & State** | How does the agent remember past research and conversations? |
| **Human-in-the-Loop** | How are high-stakes actions gated? Approval workflow? |
| **Error Handling** | What happens when a tool fails? When the agent gets confused? |
| **Safety/Guardrails** | How do they prevent loops, excessive API calls, or harmful actions? |

### Nice-to-Have Areas

| Area | What to Look For |
|------|-----------------|
| **Monitoring/Observability** | Agent action logging, cost tracking, latency monitoring |
| **Evaluation** | How do they measure agent quality? Task completion rate? |
| **Scaling** | How does the system handle concurrent research tasks? |
| **Learning** | Does the agent improve over time from partner feedback? |

---

## Example Strong Answer

```
Multi-Agent Architecture:
├── Coordinator Agent (orchestrator)
│   ├── Receives tasks from Slack/email
│   ├── Decomposes into sub-tasks
│   ├── Delegates to specialist agents
│   ├── Manages task state and progress
│   └── Reports results back to user
│
├── Research Agent
│   ├── Tools: web_search, sec_filing_search, news_api, arxiv_search
│   ├── Capabilities: find information, summarize, extract key facts
│   ├── Output: structured research findings with sources
│   └── Memory: past research indexed by company/topic
│
├── Analysis Agent
│   ├── Tools: crm_read, financial_data_api, competitor_db
│   ├── Capabilities: analyze, compare, assess relevance
│   ├── Output: analysis with recommendations
│   └── Context: company portfolio data, investment theses
│
├── Action Agent
│   ├── Tools: send_email, update_crm, send_slack, schedule_meeting
│   ├── Capabilities: execute approved actions
│   ├── Approval: all external actions require human confirmation
│   └── Audit: complete log of all actions taken
│
└── Monitor Agent (background)
    ├── Runs on schedule (hourly for news, daily for filings)
    ├── Filters for portfolio-relevant updates
    ├── Triggers alerts for high-priority items
    └── Queues items for daily briefing generation

Tool Interface Design:
├── Each tool has a clear schema (name, description, parameters, return type)
├── Tools have timeout and retry logic
├── Tools log all calls and responses
└── Cost tracking per tool (API costs, rate limits)

State Management:
├── Short-term: conversation context (last N messages)
├── Medium-term: active task state (task decomposition, progress)
├── Long-term: research memory (vector store of past findings)
└── Persistent: CRM data, partner preferences, company profiles

Safety & Guardrails:
├── Max iterations per task (prevent infinite loops)
├── Budget limits per task (max API calls, max LLM tokens)
├── Action approval tiers (low-risk auto-approve, high-risk require human)
├── Content filtering (no inappropriate content in communications)
├── Circuit breaker (stop agent if error rate exceeds threshold)
└── Complete audit trail for compliance
```

---

## Follow-Up Probing Questions

1. **"Your Research Agent needs to find information about a private company with minimal online presence. How does it handle this?"**
2. **"A partner asks: 'Compare Company X's latest quarterly results with their top 3 competitors.' Walk me through the agent's execution plan."**
3. **"The Coordinator Agent decomposes a task into 5 sub-tasks. Sub-task 3 depends on the output of sub-task 2, but sub-task 2 fails. What happens?"**
4. **"How do you manage the agent's context window? A research task generates 50 pages of findings."**
5. **"How would you evaluate whether the agent's investment briefings are actually useful to partners?"**
6. **"A partner sends the same question via Slack and email. How does the system handle deduplication?"**

---

## Scoring Rubric

| Score | Description |
|-------|-------------|
| **5 — Exceptional** | Multi-agent design with clear tool interfaces, robust safety mechanisms, state management, and monitoring. Addresses failure modes unprompted. |
| **4 — Strong** | Well-structured agent design with good tool definitions and human-in-the-loop. Addresses safety when prompted. |
| **3 — Adequate** | Basic agent design with some tools defined. Human-in-the-loop mentioned but not detailed. Limited safety considerations. |
| **2 — Below Expectations** | Vague agent description. Tools mentioned but not defined. No safety or error handling. |
| **1 — Weak** | Cannot design an agent system beyond "use LangChain agents." |
