# Interview Scoring Sheet

**Candidate Name:** ___________________________________  
**Position:** ☐ Senior AI Engineer &nbsp;&nbsp; ☐ Junior AI Engineer  
**Interviewer:** ___________________________________  
**Date:** ___________________________________  

---

## Scoring Guide

| Rating | Label | Description |
|--------|-------|-------------|
| 1 | **No Evidence** | Candidate showed no competency in this area |
| 2 | **Below Expectations** | Surface-level understanding; could not demonstrate practical ability |
| 3 | **Meets Expectations** | Solid understanding; demonstrated competency with some gaps |
| 4 | **Exceeds Expectations** | Strong competency; demonstrated depth and practical experience |
| 5 | **Exceptional** | Expert-level; demonstrated mastery, nuance, and production insight |

---

## Category 1: System Design Ability (Weight: 25%)

**What to evaluate:** Can the candidate design a scalable, production-grade AI system? Do they think about data flow, failure modes, scaling, and trade-offs?

| Sub-Criteria | Score (1–5) | Notes |
|--------------|-------------|-------|
| Defines clear system components and boundaries | ___ | |
| Identifies appropriate data flow and pipelines | ___ | |
| Considers scaling and performance trade-offs | ___ | |
| Selects appropriate tools/databases for the problem | ___ | |
| Addresses failure modes and error handling | ___ | |
| **Category Average** | **___** | |

### Evaluation Guidance
- **Score 5:** Candidate produced a complete architecture with clear reasoning for every choice. Addressed edge cases, scaling, monitoring, and fallback strategies unprompted.
- **Score 4:** Strong architecture with good tool selection. Addressed most trade-offs when prompted.
- **Score 3:** Reasonable architecture but missed some components (e.g., no caching, no error handling, no monitoring). Needed prompting for trade-offs.
- **Score 2:** Vague architecture. Could name tools but couldn't explain why or how they connect.
- **Score 1:** Could not produce a coherent system design.

---

## Category 2: Coding Ability (Weight: 20%)

**What to evaluate:** Can the candidate write clean, functional Python code for AI pipelines? Do they handle edge cases, use proper abstractions, and follow best practices?

| Sub-Criteria | Score (1–5) | Notes |
|--------------|-------------|-------|
| Code correctness and functionality | ___ | |
| Code structure and readability | ___ | |
| Proper error handling | ___ | |
| Use of appropriate libraries and APIs | ___ | |
| Testing awareness | ___ | |
| **Category Average** | **___** | |

### Evaluation Guidance
- **Score 5:** Clean, production-quality code. Proper abstractions, error handling, type hints, and testing considerations.
- **Score 4:** Functional, well-structured code with minor gaps.
- **Score 3:** Code works but has structural issues — long functions, missing error handling, or poor naming.
- **Score 2:** Code has logical errors or shows unfamiliarity with Python/AI libraries.
- **Score 1:** Could not produce functional code.

---

## Category 3: LLM Pipeline Understanding (Weight: 25%)

**What to evaluate:** Does the candidate understand how LLM-based systems work end-to-end? Can they explain and implement RAG pipelines, embeddings, chunking, retrieval, and generation?

| Sub-Criteria | Score (1–5) | Notes |
|--------------|-------------|-------|
| Understanding of RAG architecture and components | ___ | |
| Chunking strategy knowledge (size, overlap, method) | ___ | |
| Embedding model selection and usage | ___ | |
| Vector database operations (indexing, querying, filtering) | ___ | |
| Prompt engineering and LLM integration | ___ | |
| Evaluation and quality metrics awareness | ___ | |
| **Category Average** | **___** | |

### Evaluation Guidance
- **Score 5:** Deep understanding of the full RAG pipeline. Can explain trade-offs in chunking strategies, embedding models, retrieval methods. Familiar with evaluation (RAGAS, custom metrics). Understands hybrid search, re-ranking, and caching.
- **Score 4:** Strong understanding. Can build a working RAG pipeline and explain most decisions. Aware of evaluation but may not have deep experience.
- **Score 3:** Can describe a basic RAG pipeline and name the components. May struggle with nuances of chunking, re-ranking, or evaluation.
- **Score 2:** Has heard of RAG but can't describe a real implementation. Confuses concepts.
- **Score 1:** No practical understanding of LLM pipelines.

---

## Category 4: Debugging Skills (Weight: 15%)

**What to evaluate:** Can the candidate identify and fix issues in AI pipelines? Do they approach debugging systematically? Can they read error logs and trace data flow?

| Sub-Criteria | Score (1–5) | Notes |
|--------------|-------------|-------|
| Systematic debugging approach | ___ | |
| Ability to read and interpret error messages/logs | ___ | |
| Root cause identification | ___ | |
| Proposed fix quality and reasoning | ___ | |
| Awareness of common AI pipeline failure modes | ___ | |
| **Category Average** | **___** | |

### Evaluation Guidance
- **Score 5:** Immediately formulated a debugging strategy. Identified root cause quickly. Proposed a fix with explanation of why it works. Mentioned preventive measures.
- **Score 4:** Good debugging approach. Found the issue with minimal help. Proposed a reasonable fix.
- **Score 3:** Identified the general area of the problem but needed hints to find the root cause.
- **Score 2:** Struggled to formulate a debugging approach. Tried random fixes.
- **Score 1:** Could not identify any issues or propose fixes.

---

## Category 5: Communication (Weight: 15%)

**What to evaluate:** Can the candidate explain technical concepts clearly? Do they think out loud? Can they justify their decisions? Do they ask clarifying questions?

| Sub-Criteria | Score (1–5) | Notes |
|--------------|-------------|-------|
| Clarity of technical explanations | ___ | |
| Thinks aloud and shows reasoning process | ___ | |
| Asks clarifying questions when appropriate | ___ | |
| Acknowledges trade-offs and alternatives | ___ | |
| Responds well to feedback and follow-up questions | ___ | |
| **Category Average** | **___** | |

### Evaluation Guidance
- **Score 5:** Exceptional communicator. Explained complex concepts simply. Proactively discussed trade-offs. Asked insightful clarifying questions.
- **Score 4:** Clear communicator. Explained decisions well. Responsive to follow-ups.
- **Score 3:** Adequate communication. Sometimes needed prompting to explain reasoning.
- **Score 2:** Struggled to articulate technical decisions. Gave vague or overly brief answers.
- **Score 1:** Very poor communication. Could not explain their thinking.

---

## 📊 Final Score Calculation

| Category | Weight | Score (1–5) | Weighted Score |
|----------|--------|-------------|----------------|
| System Design Ability | 25% | ___ | ___ |
| Coding Ability | 20% | ___ | ___ |
| LLM Pipeline Understanding | 25% | ___ | ___ |
| Debugging Skills | 15% | ___ | ___ |
| Communication | 15% | ___ | ___ |
| **Total Weighted Score** | **100%** | | **___ / 5.0** |

---

## Decision Framework

| Weighted Score | Recommendation |
|----------------|----------------|
| 4.5 – 5.0 | **Strong Hire** — Exceptional candidate, move to offer |
| 3.5 – 4.4 | **Hire** — Strong candidate with minor gaps, recommend next round or offer |
| 2.5 – 3.4 | **Borderline** — Some strengths but significant gaps; discuss with team |
| 1.5 – 2.4 | **No Hire** — Does not meet the bar for this role |
| 1.0 – 1.4 | **Strong No Hire** — Major deficiencies across the board |

---

## Overall Assessment

**Recommendation:** ☐ Strong Hire &emsp; ☐ Hire &emsp; ☐ Borderline &emsp; ☐ No Hire &emsp; ☐ Strong No Hire

**Top Strengths:**
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

**Key Concerns:**
1. _______________________________________________
2. _______________________________________________

**Additional Notes:**

_______________________________________________
_______________________________________________
_______________________________________________
