# Interviewer Guide

A practical guide for technical interviewers evaluating AI Engineer candidates. This document covers how to run the interview, what to look for, and how to make fair, consistent hiring decisions.

---

## 🎯 Core Philosophy

> **We hire engineers who build, not people who memorize.**

Every stage of this interview is designed to surface practical, hands-on AI engineering ability. You should come away from each interview with a clear answer to: **"Can this person design, build, and debug real AI systems?"**

---

## 📋 Before the Interview

### Preparation Checklist (30 minutes before)

- [ ] Review candidate's resume and identify AI-relevant experience
- [ ] Complete the GitHub Portfolio Evaluation (see `github_portfolio_evaluation.md`)
- [ ] Print or open the Interview Scoring Sheet (see `interview_scoring_sheet.md`)
- [ ] Review the Interview Strategy for the specific role (`senior_ai_engineer/interview_strategy.md` or `junior_ai_engineer/interview_strategy.md`)
- [ ] Select 1–2 debugging exercises appropriate for the role
- [ ] Prepare a whiteboarding tool (Excalidraw, Miro, or a physical whiteboard)
- [ ] Test your video/audio if the interview is remote

### Candidate Background Review

Before the interview, note:
1. **Which AI tools/frameworks** appear in their resume? (LangChain, LlamaIndex, specific vector DBs, etc.)
2. **What scale** have they worked at? (Startup, enterprise, personal projects)
3. **What domains** have they worked in? (Finance, healthcare, general — note that finance experience is a plus)
4. **GitHub highlights** from your portfolio evaluation

---

## ⏱️ Interview Stage Timing

### Senior AI Engineer (60–75 minutes)

| Stage | Duration | Focus |
|-------|----------|-------|
| 1. Introduction & GitHub Deep Dive | 10–15 min | Background, portfolio review, project discussions |
| 2. System Design: RAG Architecture | 15–20 min | RAG system design for a real-world scenario |
| 3. System Design: Agent / Advanced | 10–15 min | Agent orchestration or GraphRAG design |
| 4. Debugging Exercise | 10–15 min | Identify and fix a broken AI pipeline |
| 5. Wrap-up & Candidate Questions | 5–10 min | Candidate's questions, next steps |

### Junior AI Engineer (45–60 minutes)

| Stage | Duration | Focus |
|-------|----------|-------|
| 1. Introduction & GitHub Walkthrough | 10 min | Background, portfolio review |
| 2. Practical RAG Discussion | 10–15 min | Basic RAG pipeline design |
| 3. Coding Task | 15–20 min | Python coding for an AI pipeline |
| 4. Debugging Exercise | 10 min | Simple pipeline bug identification |
| 5. Wrap-up & Candidate Questions | 5 min | Candidate's questions, next steps |

---

## 🟢 Signals of a Strong Candidate

### Immediate Green Flags

1. **Thinks in systems, not tools** — "I'd use a vector database here because..." vs "I'd use Pinecone"
2. **Asks clarifying questions** — "What's the expected query volume?" "What's the latency requirement?"
3. **Discusses trade-offs unprompted** — "ChromaDB is simpler to set up but Qdrant gives us better filtering..."
4. **Shows debugging instinct** — Immediately checks data flow, not just code syntax
5. **Talks about evaluation** — "How would we measure retrieval quality?" "I'd set up RAGAS metrics..."
6. **Production awareness** — Mentions monitoring, logging, caching, error handling without prompting
7. **Iterative thinking** — "For v1 I'd do X, then optimize with Y"

### Senior-Specific Green Flags

- Can whiteboard a complete system architecture with data flows
- Discusses scaling strategies (sharding, caching, async processing)
- Mentions observability, A/B testing, or experimentation frameworks
- Has opinions on embedding model selection based on use case
- Understands when NOT to use an LLM
- Can discuss graph database + LLM integration patterns
- Familiar with multiple agent frameworks and can compare them

### Junior-Specific Green Flags

- Can explain a RAG pipeline end-to-end
- Comfortable writing Python for AI pipelines
- Understands what embeddings are and how they're used for retrieval
- Can debug basic pipeline issues with systematic approach
- Shows eagerness to learn and asks good questions
- Has built at least one working AI project (even a simple one)

---

## 🔴 Red Flags to Watch For

### Immediate Red Flags

1. **Can't explain their own projects** — If they built it, they should be able to explain every decision
2. **Buzzword-heavy, substance-light** — "I used LangChain with RAG and vector embeddings for AI" (means nothing)
3. **No mention of evaluation** — Never once asks "how would we know if this is working?"
4. **Copy-paste engineering** — Describes following tutorials but can't modify or extend them
5. **No error handling awareness** — Builds happy-path-only systems
6. **Hardcodes everything** — API keys in code, model names as strings, no configuration

### Senior-Specific Red Flags

- Cannot draw a system architecture when asked
- Has never deployed an AI system to production
- Cannot explain the difference between various vector databases
- Has no opinion on chunking strategies ("I just use the default")
- Cannot discuss agent orchestration beyond basic LangChain agents
- No experience with any form of evaluation or experimentation
- Cannot explain how they would debug a RAG system with poor retrieval quality

### Junior-Specific Red Flags

- Cannot write basic Python functions without significant help
- Has never built anything outside a tutorial
- Cannot explain what an embedding is
- Does not understand the concept of retrieval in RAG
- Cannot read an error traceback

---

## 🎤 Interview Techniques

### 1. The "Walk Me Through" Technique

Ask the candidate to walk you through a system they've built or would build. Listen for:
- **Structure:** Do they start with requirements and work down to implementation?
- **Depth:** Can they go deeper when you probe?
- **Breadth:** Do they consider adjacent concerns (monitoring, scaling, security)?

**Example prompts:**
- "Walk me through how you'd build a document Q&A system from scratch."
- "Walk me through the architecture of the most complex AI system you've built."

### 2. The "What Could Go Wrong" Technique

After the candidate describes a system, ask what could go wrong. This tests:
- Production awareness
- Debugging mindset
- Understanding of failure modes in AI systems

**Example prompts:**
- "This RAG system is deployed. Users report that answers are often irrelevant. Where do you start debugging?"
- "Your agent is calling the same tool in a loop. What's happening?"

### 3. The "Scale It" Technique

Take whatever the candidate designed and ask them to scale it 10–100x. This tests:
- Understanding of bottlenecks
- Knowledge of scaling patterns (caching, sharding, async, queuing)
- Ability to think about system evolution

**Example prompts:**
- "This works great for 100 documents. Now we have 10,000. What changes?"
- "We now have 1,000 concurrent users. What breaks first?"

### 4. The "Why Not" Technique

Challenge the candidate's tool or architecture choices to test depth of understanding.

**Example prompts:**
- "You chose ChromaDB. Why not Pinecone? Why not pgvector?"
- "You're using recursive text splitter. Why not semantic chunking?"
- "Why LangChain and not LlamaIndex for this use case?"

---

## 📝 Scoring Best Practices

1. **Score during the interview**, not after — Take brief notes in real-time
2. **Use the scoring sheet** for every interview — Consistency matters
3. **Score each category independently** — Don't let a strong area inflate weak areas
4. **Compare to the role**, not to yourself — Score based on expected skill level
5. **Document specific examples** — "Candidate correctly identified the root cause was chunk size, not embedding model" is better than "good debugging"
6. **Discuss borderline cases** — If you're torn, bring specific observations to the debrief

---

## 🤝 Creating a Good Candidate Experience

1. **Start warm** — 2 minutes of casual conversation to put the candidate at ease
2. **Explain the format** — Tell them what to expect so they can manage their time
3. **Encourage thinking aloud** — "I'd love to hear your thought process as you work through this"
4. **Give hints when stuck** — A good interview reveals capability, not trick ability. If stuck for 2+ minutes, give a nudge
5. **Leave time for their questions** — Candidates who ask good questions are often strong engineers
6. **Be honest about the role** — Describe real challenges the team faces

---

## 📞 Post-Interview

1. **Complete the scoring sheet immediately** — Memory fades fast
2. **Write 2–3 sentence summary** — "Strong senior candidate with deep RAG experience. Excellent debugging instinct. Slight gap in graph database knowledge but strong overall."
3. **Make a clear recommendation** — Strong Hire / Hire / Borderline / No Hire / Strong No Hire
4. **Submit feedback within 24 hours** — Prompt feedback keeps the hiring pipeline moving
