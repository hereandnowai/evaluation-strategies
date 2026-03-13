# GitHub Portfolio Evaluation Checklist

Use this checklist when reviewing a candidate's GitHub profile and repositories before or during the interview. The goal is to assess whether the candidate has **real, hands-on AI engineering experience** versus copied tutorials or superficial projects.

---

## 📋 Pre-Interview GitHub Review (15–20 minutes)

Before the interview, spend 15–20 minutes reviewing the candidate's GitHub. Focus on their **most recent and most starred repositories**, especially anything related to AI/ML/LLM work.

---

## 1. Project Originality (0–5 points)

| Score | Criteria |
|-------|----------|
| 0 | No original projects; only forks with no modifications |
| 1 | Forks with minor modifications or tutorial follow-alongs |
| 2 | Some original projects but mostly basic (e.g., simple CRUD with an LLM call) |
| 3 | Original projects that solve a real problem with some AI component |
| 4 | Multiple original AI projects showing creative problem-solving |
| 5 | Impressive original work; novel applications, custom pipelines, or open-source contributions to AI tools |

### What to Look For
- Are projects cloned from tutorials (check commit history for "initial commit" with full code)?
- Do READMEs describe a personal motivation or use case?
- Is there evidence of iterative development (multiple commits over time)?
- Do they contribute to established AI/ML open-source projects?

### Red Flags 🚩
- Repos named "langchain-tutorial", "llm-course-project" with no modifications
- All repos created within a 1–2 week span (resume padding)
- README content copied from course materials

---

## 2. Code Quality (0–5 points)

| Score | Criteria |
|-------|----------|
| 0 | No readable code; scripts with no structure |
| 1 | Code runs but is messy — no functions, no naming conventions |
| 2 | Basic structure — some functions/classes but inconsistent |
| 3 | Clean code with proper naming, functions, and basic error handling |
| 4 | Well-structured with separation of concerns, type hints, logging |
| 5 | Production-grade — config management, error handling, testing, linting |

### What to Look For
- Consistent code style and naming conventions
- Proper use of functions/classes (not one giant script)
- Error handling and edge case awareness
- Type hints (Python) or proper typing
- Environment variable management (no hardcoded API keys!)
- Use of `.env` files, config files, or secret management

### Red Flags 🚩
- API keys committed in code
- No `.gitignore` (committing `__pycache__`, `.env`, `node_modules`)
- Single-file applications with 500+ lines
- No error handling around API calls or database operations

---

## 3. Documentation (0–5 points)

| Score | Criteria |
|-------|----------|
| 0 | No README or documentation |
| 1 | Basic README with project title only |
| 2 | README with description and basic setup instructions |
| 3 | Good README with architecture explanation, setup steps, and usage |
| 4 | Comprehensive docs with architecture diagrams, API docs, and examples |
| 5 | Excellent docs — clear problem statement, architecture decisions, trade-offs documented, contribution guide |

### What to Look For
- Does the README explain **why** the project exists, not just what it does?
- Are setup instructions complete and reproducible?
- Is there an architecture diagram or system overview?
- Are design decisions and trade-offs documented?
- Are there inline code comments for complex logic?

---

## 4. Architecture Clarity (0–5 points)

| Score | Criteria |
|-------|----------|
| 0 | No discernible architecture; spaghetti code |
| 1 | Some separation but no clear pattern |
| 2 | Basic modular structure (separate files for different concerns) |
| 3 | Clear architectural pattern — proper service/model/route separation |
| 4 | Well-designed system with clear data flow, dependency injection, configs |
| 5 | Production-grade architecture — microservices or clean monolith, clear API boundaries, scalability considerations |

### What to Look For
- Is there a clear separation between data ingestion, processing, and serving?
- Are AI/ML components properly abstracted (not inline OpenAI calls everywhere)?
- Is the retrieval pipeline separate from the LLM generation logic?
- Is configuration externalized?
- Is there a clear data flow from input to output?

---

## 5. Use of LLM/AI Tooling (0–5 points)

| Score | Criteria |
|-------|----------|
| 0 | No AI/LLM tooling evident |
| 1 | Basic OpenAI API calls with hardcoded prompts |
| 2 | Uses a framework (LangChain/LlamaIndex) but in a basic tutorial-like way |
| 3 | Proper use of AI tooling — custom chains, retrieval pipelines, or agent setups |
| 4 | Advanced usage — custom embeddings, hybrid search, evaluation pipelines, multiple LLM providers |
| 5 | Expert-level — custom agent architectures, GraphRAG, production RAG with evaluation, fine-tuning pipelines |

### What to Look For
- Which LLM frameworks are they using? (LangChain, LlamaIndex, Haystack, custom)
- Are they using vector databases? Which ones? (Pinecone, Weaviate, ChromaDB, Qdrant, pgvector)
- Do they have RAG pipelines with proper chunking strategies?
- Is there any evaluation or experimentation code?
- Do they handle streaming, caching, or fallback logic?
- Are they using graph databases (Neo4j) with LLMs?

### Red Flags 🚩
- Only using `openai.ChatCompletion.create()` with no pipeline structure
- No chunking strategy visible (dumping entire documents into context)
- No retrieval evaluation or metrics

---

## 6. Deployment Readiness (0–5 points)

| Score | Criteria |
|-------|----------|
| 0 | No deployment considerations |
| 1 | Some Docker awareness but no actual Dockerfile |
| 2 | Dockerfile present but basic |
| 3 | Docker + docker-compose, proper environment management |
| 4 | CI/CD pipeline, containerization, health checks, monitoring setup |
| 5 | Production deployment — Kubernetes configs, scaling considerations, logging, monitoring, security |

### What to Look For
- Dockerfile and docker-compose.yml present?
- CI/CD configuration (GitHub Actions, GitLab CI)?
- Environment variable management for different environments?
- Health check endpoints?
- Logging and monitoring setup?
- Any evidence of load testing or scaling considerations?

---

## 📊 Scoring Summary

| Category | Score (0–5) | Weight | Weighted Score |
|----------|-------------|--------|----------------|
| Project Originality | ___ | 2x | ___ |
| Code Quality | ___ | 2x | ___ |
| Documentation | ___ | 1x | ___ |
| Architecture Clarity | ___ | 2x | ___ |
| Use of LLM/AI Tooling | ___ | 2x | ___ |
| Deployment Readiness | ___ | 1x | ___ |
| **Total** | | | **___ / 50** |

### Interpretation Guide

| Total Score | Assessment |
|-------------|------------|
| 40–50 | **Exceptional** — Strong GitHub presence, proceed with high confidence |
| 30–39 | **Strong** — Solid portfolio, good signals for interview |
| 20–29 | **Average** — Some experience evident, dig deeper in interview |
| 10–19 | **Below Average** — Limited hands-on evidence, proceed with caution |
| 0–9  | **Weak** — No meaningful AI engineering evidence on GitHub |

---

## 🎤 Interview Follow-Up Questions

After reviewing the portfolio, prepare 2–3 questions to ask during the interview:

1. **"Walk me through the architecture of [specific project]. Why did you make these design decisions?"**
2. **"What was the hardest bug you encountered in [project]? How did you debug it?"**
3. **"If you had to scale [project] to 100x the current load, what would you change?"**
4. **"What would you do differently if you rebuilt [project] from scratch today?"**
5. **"How did you evaluate the quality of your RAG pipeline / agent / LLM output?"**
