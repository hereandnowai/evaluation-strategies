# Senior AI Engineer — Interview Strategy

## Overview

This interview evaluates candidates for a **Senior AI Engineer** role (9–13 years experience, 3–5 years hands-on with LLMs, RAG, agent frameworks, and graph databases). The focus is on **architectural leadership**, system design under constraints, and production-grade debugging.

---

## Recommended Interview Flow (60–75 minutes)

```
┌─────────────────────────────────────────────────────────────────────┐
│  Stage 1: GitHub Deep Dive                          (10-15 min)    │
│  ────────────────────────────────────────────────────              │
│  Review candidate's portfolio, ask about architecture              │
│  decisions, debugging war stories, and scaling challenges          │
│                                                                     │
│  Stage 2: RAG Architecture Design                   (15-20 min)    │
│  ────────────────────────────────────────────────────              │
│  Present a real-world RAG scenario (e.g., 10K PDFs)                │
│  Candidate whiteboads architecture, discusses trade-offs           │
│                                                                     │
│  Stage 3: Agent / Advanced System Design            (10-15 min)    │
│  ────────────────────────────────────────────────────              │
│  AI agent orchestration OR GraphRAG design problem                 │
│  Tests multi-component system thinking                             │
│                                                                     │
│  Stage 4: Debugging Exercise                        (10-15 min)    │
│  ────────────────────────────────────────────────────              │
│  Present a broken RAG pipeline or agent failure scenario           │
│  Candidate diagnoses and proposes fixes                            │
│                                                                     │
│  Stage 5: Wrap-up & Candidate Questions             (5-10 min)    │
│  ────────────────────────────────────────────────────              │
│  Candidate's questions, discuss next steps                         │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Stage 1: GitHub Deep Dive (10–15 minutes)

### Purpose
Establish the candidate's actual hands-on experience. Distinguish real builders from tutorial followers.

### How to Run
1. Open the candidate's GitHub profile (reviewed using `github_portfolio_evaluation.md`)
2. Pick their **most impressive AI-related repository**
3. Ask them to walk through the architecture and key decisions

### Key Questions
- "Walk me through the architecture of this project. Why did you choose this approach?"
- "What was the hardest technical problem you solved in this project?"
- "How did you handle [specific component]? Why that approach over alternatives?"
- "If you had to rebuild this for 100x scale, what would change?"
- "How did you evaluate the quality of your outputs?"

### What to Listen For
- **Depth of ownership** — Did they build it, or did they follow a tutorial?
- **Decision rationale** — Can they explain WHY, not just WHAT?
- **Production awareness** — Do they mention deployment, monitoring, error handling?
- **Evaluation mindset** — Did they measure quality somehow?

---

## Stage 2: RAG Architecture Design (15–20 minutes)

### Purpose
Test the candidate's ability to design a production RAG system with real-world constraints.

### How to Run
1. Present a design scenario from `system_design_questions.md` or `practical_tasks/rag_architecture_task.md`
2. Ask the candidate to whiteboard the architecture
3. Probe deeper with follow-up questions

### Recommended Scenario
> "Design a RAG system for a financial services company that needs to enable analysts to query 10,000 PDF research reports. Reports range from 5 to 200 pages. Analysts need accurate, sourced answers within 3 seconds."

### Probing Areas
- **Document Processing:** How do they handle 200-page PDFs? Chunking strategy?
- **Embedding Choice:** Which model? Why? Dimensionality trade-offs?
- **Vector Database:** Which one? How do they handle metadata filtering?
- **Retrieval Strategy:** Top-k? Hybrid search? Re-ranking?
- **Generation:** Prompt engineering? Context window management? Hallucination prevention?
- **Evaluation:** How do they measure retrieval quality? Answer quality?
- **Scaling:** Caching? Async processing? Batch ingestion?

---

## Stage 3: Agent / Advanced System Design (10–15 minutes)

### Purpose
Test the candidate's ability to design complex multi-component AI systems beyond basic RAG.

### Option A: Agent Orchestration
Use `practical_tasks/agent_system_design_task.md`

> "Design an AI agent system that automates email triage and response drafting for a customer support team."

### Option B: GraphRAG Design
Use `practical_tasks/graph_rag_task.md`

> "Design a knowledge graph + LLM system for a medical research organization."

### Probing Areas
- **Agent Architecture:** How do they handle tool calling, state management, error recovery?
- **Graph+LLM:** How do they combine structured and unstructured data?
- **Orchestration:** How do they manage multi-step workflows?
- **Safety:** How do they prevent agent loops, hallucinations, or unsafe actions?

---

## Stage 4: Debugging Exercise (10–15 minutes)

### Purpose
Test the candidate's ability to diagnose and fix real AI system failures.

### How to Run
1. Present a debugging scenario from `debugging_exercises/`
2. Share the code/setup with the candidate
3. Ask them to identify the issue(s) and propose fixes
4. Ask what preventive measures they would add

### Option A: Broken RAG Pipeline
Use `debugging_exercises/broken_rag_pipeline.md`

### Option B: Agent Failure Scenario
Use `debugging_exercises/agent_failure_scenario.md`

### What to Listen For
- **Systematic approach** — Do they have a debugging methodology?
- **Root cause analysis** — Do they find the actual cause, not just symptoms?
- **Prevention thinking** — Do they suggest monitoring, tests, or guardrails?

---

## Stage 5: Wrap-up (5–10 minutes)

### Purpose
Let the candidate ask questions and close the interview professionally.

### Strong Candidate Questions (Green Flags)
- "What does the AI stack look like at the company?"
- "How do you evaluate model/pipeline quality in production?"
- "What's the biggest AI engineering challenge the team is facing?"
- "How is the team structured? How much ownership do engineers have?"

### Weak Candidate Questions (Yellow Flags)
- Only asks about compensation/benefits (not a red flag alone, but combined with weak performance...)
- No questions at all
- Very generic questions that show no research about the role

---

## 📊 Post-Interview Evaluation

Complete the scoring sheet in `common/interview_scoring_sheet.md` immediately after the interview.

### Senior-Specific Decision Criteria

| Signal | Hire | No Hire |
|--------|------|---------|
| System Design | Produced complete architecture with trade-offs | Could not draw a coherent system |
| RAG Depth | Discussed chunking, re-ranking, evaluation | Only knows "put docs in vector DB, query with LLM" |
| Agent/Graph | Designed multi-component system with safety | Could not go beyond basic LangChain agent |
| Debugging | Systematic approach, found root cause | Random guessing, surface-level fixes |
| Communication | Clear, structured explanations | Vague, buzzword-heavy |
