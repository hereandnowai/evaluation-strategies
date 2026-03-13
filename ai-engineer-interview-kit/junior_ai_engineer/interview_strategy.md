# Junior AI Engineer — Interview Strategy

## Overview

This interview evaluates candidates for a **Junior AI Engineer** role (4–8 years experience, 3–4 years hands-on with LLMs, RAG, and vector databases). The focus is on **implementation ability**, basic pipeline understanding, Python coding, and debugging skills.

---

## Recommended Interview Flow (45–60 minutes)

```
┌─────────────────────────────────────────────────────────────────────┐
│  Stage 1: Introduction & GitHub Walkthrough         (10 min)       │
│  ────────────────────────────────────────────────────              │
│  Background discussion, portfolio review, project walk-through     │
│                                                                     │
│  Stage 2: Practical RAG Discussion                  (10-15 min)    │
│  ────────────────────────────────────────────────────              │
│  Basic RAG pipeline design, embeddings, retrieval concepts         │
│                                                                     │
│  Stage 3: Python Coding Task                        (15-20 min)    │
│  ────────────────────────────────────────────────────              │
│  Write Python code for an AI pipeline task                         │
│  (from coding_tasks/ folder)                                       │
│                                                                     │
│  Stage 4: Debugging Exercise                        (10 min)       │
│  ────────────────────────────────────────────────────              │
│  Identify bugs in a simple pipeline                                │
│  (from debugging_exercises/ folder)                                │
│                                                                     │
│  Stage 5: Wrap-up & Candidate Questions             (5 min)       │
│  ────────────────────────────────────────────────────              │
│  Candidate's questions, next steps                                 │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Stage 1: Introduction & GitHub Walkthrough (10 minutes)

### Purpose
Understand the candidate's background and verify they have real hands-on experience.

### How to Run
1. Ask about their background and what drew them to AI engineering
2. Open their GitHub profile (reviewed using `common/github_portfolio_evaluation.md`)
3. Pick their **best AI-related project** and ask them to walk through it

### Key Questions
- "Tell me about the most interesting AI project you've built. What problem did it solve?"
- "Walk me through how this project works. What happens when a user submits a query?"
- "What was the hardest part of building this? How did you solve it?"
- "What libraries or tools did you use? Why those over alternatives?"

### What to Listen For
- Can they explain their own code clearly?
- Do they understand the tools they used, or just followed a tutorial?
- Do they mention any challenges or debugging they did?
- Can they describe the data flow from input to output?

---

## Stage 2: Practical RAG Discussion (10–15 minutes)

### Purpose
Test the candidate's understanding of RAG fundamentals and their ability to design a basic pipeline.

### How to Run
1. Ask practical questions from `practical_questions.md`
2. Start simple, then probe deeper based on their answers
3. Focus on understanding vs. memorized definitions

### Key Questions
- "How would you build a simple Q&A chatbot over a collection of company documents?"
- "What are embeddings and why do we use them in a RAG system?"
- "You have 100 PDF documents to make searchable. Walk me through the steps."
- "How would you decide what chunk size to use?"
- "What happens if the retrieved documents don't contain the answer?"

### What to Listen For
- Can they describe a RAG pipeline end-to-end (document → chunks → embeddings → vector DB → retrieval → LLM → answer)?
- Do they understand what embeddings represent?
- Can they reason about chunking trade-offs (too small = lost context, too large = noise)?
- Do they consider the "no answer" case?

---

## Stage 3: Python Coding Task (15–20 minutes)

### Purpose
Test the candidate's ability to write Python code for AI pipeline tasks.

### How to Run
1. Choose a coding task from `coding_tasks/basic_rag_task.md` or `coding_tasks/embeddings_pipeline_task.md`
2. Share the task via screen share or a shared document
3. Let them code in their preferred IDE or a shared environment
4. Encourage them to think aloud

### Tips for the Interviewer
- **Give help if stuck on syntax** — This tests AI engineering, not Python memorization
- **Focus on approach, not perfection** — Do they structure their solution well?
- **Note error handling** — Do they consider what could go wrong?
- **Look for best practices** — Proper variable names, functions, imports

---

## Stage 4: Debugging Exercise (10 minutes)

### Purpose
Test the candidate's ability to read code, identify bugs, and propose fixes.

### How to Run
1. Use `debugging_exercises/simple_pipeline_bug.md`
2. Share the buggy code
3. Ask them to identify the issues and explain how to fix them

### What to Listen For
- Do they read the code methodically or guess randomly?
- Can they trace the data flow to find where things go wrong?
- Do they propose clear fixes?
- Do they mention how to prevent similar bugs?

---

## Stage 5: Wrap-up (5 minutes)

### Purpose
Let the candidate ask questions and close professionally.

### Strong Candidate Questions (Green Flags)
- "What does the team's AI tech stack look like?"
- "What kind of projects would I work on in the first few months?"
- "How does the team handle code reviews and collaboration?"
- "What learning opportunities are available?"

---

## 📊 Post-Interview Evaluation

Complete the scoring sheet in `common/interview_scoring_sheet.md` immediately.

### Junior-Specific Decision Criteria

| Signal | Hire | No Hire |
|--------|------|---------|
| RAG Understanding | Can describe pipeline end-to-end, understands concepts | Cannot explain what RAG is or how retrieval works |
| Python Coding | Writes functional code with decent structure | Cannot write basic Python functions |
| Debugging | Reads code methodically, finds most bugs | Cannot identify obvious bugs |
| Portfolio | Has built at least one working AI project | No hands-on projects, only tutorials |
| Communication | Explains thinking clearly, asks good questions | Cannot articulate technical concepts |
| Growth Potential | Shows curiosity, asks questions, admits gaps honestly | Overconfident without substance |
