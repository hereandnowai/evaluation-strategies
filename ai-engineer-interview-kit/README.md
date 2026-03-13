# AI Engineer Interview Evaluation Kit

A practical, hands-on interview evaluation framework for hiring **Senior AI Engineers** and **Junior AI Engineers**. This toolkit is designed for technical interviewers who need to distinguish real AI engineers from candidates with only theoretical or superficial experience.

---

## 🎯 Philosophy

This framework is built on one core principle: **real AI engineers build things.**

Every question, task, and exercise in this kit focuses on practical engineering ability — not academic theory. Candidates are evaluated on their ability to design, build, debug, and scale AI systems in production.

### What We Test

| Area | Senior | Junior |
|------|--------|--------|
| RAG Architecture Design | ✅ Deep | ✅ Basic |
| AI Agent Orchestration | ✅ | — |
| Graph + LLM Reasoning | ✅ | — |
| Vector Database Usage | ✅ | ✅ |
| Embeddings & Retrieval | ✅ | ✅ |
| Debugging AI Pipelines | ✅ Complex | ✅ Simple |
| Python Coding | ✅ | ✅ |
| System Scaling | ✅ | — |
| Prompt Engineering | ✅ | ✅ |

---

## 📁 Repository Structure

```
ai-engineer-interview-kit/
│
├── README.md                          ← You are here
│
├── common/
│   ├── github_portfolio_evaluation.md ← GitHub repo evaluation checklist
│   ├── interview_scoring_sheet.md     ← Structured scoring rubric
│   └── interviewer_guide.md           ← How to run the interview
│
├── senior_ai_engineer/
│   ├── interview_strategy.md          ← 60-75 min interview flow
│   ├── system_design_questions.md     ← Architecture design problems
│   ├── practical_tasks/
│   │   ├── rag_architecture_task.md   ← RAG system design exercise
│   │   ├── agent_system_design_task.md← Agent orchestration exercise
│   │   └── graph_rag_task.md          ← GraphRAG design exercise
│   ├── debugging_exercises/
│   │   ├── broken_rag_pipeline.md     ← Faulty RAG pipeline debugging
│   │   └── agent_failure_scenario.md  ← Agent loop failure debugging
│   └── take_home_assignment/
│       └── senior_take_home.md        ← Production RAG assistant project
│
└── junior_ai_engineer/
    ├── interview_strategy.md          ← 45-60 min interview flow
    ├── practical_questions.md         ← Hands-on practical questions
    ├── coding_tasks/
    │   ├── basic_rag_task.md          ← Simple RAG pipeline task
    │   └── embeddings_pipeline_task.md← Embeddings implementation task
    ├── debugging_exercises/
    │   └── simple_pipeline_bug.md     ← Simple pipeline debugging
    └── take_home_assignment/
        └── junior_take_home.md        ← Simple RAG chatbot project
```

---

## 🚀 Quick Start for Interviewers

1. **Read** `common/interviewer_guide.md` for the overall approach
2. **Choose** the appropriate role folder (`senior_ai_engineer/` or `junior_ai_engineer/`)
3. **Review** the `interview_strategy.md` for the recommended flow
4. **Prepare** scoring sheets from `common/interview_scoring_sheet.md`
5. **Select** tasks and exercises based on the candidate's background
6. **Evaluate** GitHub portfolios using `common/github_portfolio_evaluation.md`

---

## 📊 Evaluation Quick Reference

### Senior AI Engineer (9–13 years experience)
- **Interview Duration:** 60–75 minutes
- **Focus:** Architecture leadership, complex system design, production scaling
- **Key Differentiator:** Can they design AND debug multi-component AI systems?

### Junior AI Engineer (4–8 years experience)
- **Interview Duration:** 45–60 minutes
- **Focus:** Implementation ability, basic RAG pipelines, Python coding
- **Key Differentiator:** Can they build, understand, and troubleshoot working AI pipelines?

---

## ⚠️ What This Framework Avoids

- ❌ Textbook ML theory questions
- ❌ "Explain backpropagation" style questions
- ❌ Abstract mathematical puzzles
- ❌ LeetCode-style algorithm problems
- ❌ Questions with no relation to real AI engineering work

---

## ✅ What This Framework Tests

- ✅ Real architecture decisions under constraints
- ✅ Debugging actual broken AI pipelines
- ✅ Code comprehension and implementation
- ✅ System scaling and performance thinking
- ✅ Tool selection and trade-off analysis
- ✅ Production deployment awareness
