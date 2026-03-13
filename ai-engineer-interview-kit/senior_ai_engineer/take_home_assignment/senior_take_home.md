# Senior AI Engineer — Take-Home Assignment

## Assignment: Production-Ready RAG Document Assistant

### Overview

Build a **production-ready RAG assistant** that allows users to upload documents and ask questions about them. This assignment tests your ability to design, build, and deliver a complete AI system — not just a prototype.

**Estimated Time:** 8–12 hours  
**Deadline:** 5 business days from receipt

---

## Requirements

### Core Functionality

1. **Document Ingestion**
   - Accept PDF and Markdown file uploads
   - Parse documents with layout awareness (handle tables, headers, lists)
   - Implement a deliberate chunking strategy (explain your choice)
   - Extract and store metadata (filename, page number, section headers)

2. **Embedding & Storage**
   - Choose an appropriate embedding model (justify your choice)
   - Store embeddings in a vector database (any choice — justify it)
   - Support incremental document addition (don't re-index everything on new upload)

3. **Retrieval Pipeline**
   - Implement retrieval with at least **one advanced technique** beyond basic top-K similarity:
     - Hybrid search (dense + sparse)
     - Re-ranking
     - Query expansion
     - Contextual compression
     - Metadata filtering
   - Return source citations (document name, page/section)

4. **Answer Generation**
   - Use any LLM (open-source or API — justify your choice)
   - Implement a prompt that prevents hallucination (answer only from context)
   - Handle "I don't know" gracefully when information isn't in the documents
   - Support streaming responses

5. **Simple UI**
   - Web-based chat interface (React, Streamlit, Gradio, or similar)
   - Document upload capability
   - Display answers with source citations
   - Show which documents are currently indexed

---

### Engineering Quality Requirements

These are **equally important** as the feature requirements:

| Requirement | Details |
|-------------|---------|
| **Code Structure** | Clean architecture with separation of concerns (ingestion, retrieval, generation as separate modules) |
| **Configuration** | All settings (chunk size, model names, DB paths) in config file or environment variables |
| **Error Handling** | Graceful error handling for file parsing failures, API errors, empty retrieval |
| **Logging** | Structured logging for ingestion, retrieval, and generation steps |
| **Documentation** | Clear README with architecture diagram, setup instructions, and design decisions |
| **Testing** | At least basic tests for core retrieval logic |
| **Docker** | Dockerized application (docker-compose for multi-container setup) |

---

## Deliverables

1. **GitHub Repository** (public or invite us as collaborator)
   - Clean commit history showing iterative development (not one giant commit)
   - `.env.example` file with required environment variables
   - `docker-compose.yml` for one-command startup

2. **Architecture Document** (in README or separate `ARCHITECTURE.md`)
   - System architecture diagram
   - Data flow from upload → chunking → embedding → retrieval → answer
   - Explanation of key design decisions with trade-offs considered
   - What you would change for 100x scale

3. **Demo Video** (3–5 minutes, screen recording)
   - Upload a sample document
   - Ask 3–4 questions and show the responses
   - Show source citations
   - Demonstrate at least one edge case (question not in docs, ambiguous question)

---

## Evaluation Criteria

| Category | Weight | What We Look For |
|----------|--------|-----------------|
| **Architecture & Design** | 25% | Clean separation of concerns, appropriate tool selection, scalability considerations |
| **RAG Pipeline Quality** | 25% | Chunking strategy, retrieval quality, citation accuracy, hallucination handling |
| **Code Quality** | 20% | Clean code, error handling, logging, configuration management, testing |
| **Engineering Practices** | 15% | Docker, documentation, git practices, reproducibility |
| **Communication** | 15% | Architecture document clarity, demo video quality, README completeness |

### Scoring Guide

| Score | Label | Description |
|-------|-------|-------------|
| **9–10** | **Exceptional** | Production-ready system with advanced retrieval, excellent code quality, and thorough documentation. Ready to deploy. |
| **7–8** | **Strong** | Well-built system with good architecture. Minor gaps in testing or documentation. Strong engineering signals. |
| **5–6** | **Adequate** | Working system that handles basic cases. Some code quality or architecture issues. Demonstrates competency but not mastery. |
| **3–4** | **Below Expectations** | Basic prototype that works for the happy path. Lacks error handling, testing, documentation, or containerization. |
| **1–2** | **Weak** | Incomplete or non-functional. Tutorial-level code without modification. |

---

## Sample Document Set

Use these for your demo (or include your own):

1. A technical whitepaper (10+ pages PDF)
2. A company handbook or policy document
3. A product specification document

You can use any publicly available PDFs. Include the sample documents in your repo under a `sample_docs/` directory.

---

## Bonus Points (Not Required)

These differentiate exceptional candidates:

- **Evaluation Pipeline:** Automated evaluation of retrieval quality (e.g., RAGAS metrics)
- **Multi-Modal:** Handle images/tables within documents
- **Conversation Memory:** Multi-turn conversations with follow-up questions
- **Admin Dashboard:** Simple metrics view (queries/day, average retrieval scores, popular documents)
- **Graph Integration:** Use a knowledge graph alongside vector search for entity-rich documents

---

## What We're NOT Looking For

- ❌ Fine-tuned models (not the focus of this assignment)
- ❌ Beautiful UI (functional is sufficient)
- ❌ Novel ML research
- ❌ Support for every file format imaginable

Focus on **engineering quality, architecture decisions, and a solid retrieval pipeline**.

---

## Questions?

If you have questions about the assignment scope or requirements, reach out to your interview coordinator. We'd rather you ask than make incorrect assumptions.
