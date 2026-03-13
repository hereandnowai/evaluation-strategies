# Junior AI Engineer — Take-Home Assignment

## Assignment: Simple RAG Chatbot

### Overview

Build a **simple RAG chatbot** that lets users upload documents and ask questions about them. This assignment tests your ability to build a working AI pipeline, write clean Python code, and deliver a usable product.

**Estimated Time:** 4–6 hours  
**Deadline:** 3 business days from receipt

---

## Requirements

### Core Functionality

1. **Document Upload**
   - Accept text files (.txt) and PDF files (.pdf) as input
   - Parse the text content from uploaded files
   - Display which documents have been loaded

2. **Text Processing**
   - Split documents into chunks suitable for retrieval
   - Choose a reasonable chunk size (explain your choice in the README)

3. **Embeddings & Storage**
   - Use any embedding model (OpenAI, HuggingFace sentence-transformers, etc.)
   - Store the embeddings using any vector database or library (ChromaDB, FAISS, or even in-memory)

4. **Question Answering**
   - Accept user questions via a chat interface
   - Retrieve the most relevant chunks from the stored documents
   - Use an LLM to generate an answer based on the retrieved context
   - The answer should indicate if the information is not found in the documents

5. **Simple UI**
   - A chat-style interface (Streamlit, Gradio, or basic HTML/Flask)
   - Users should see their question and the bot's answer
   - Show which document(s) the answer came from

---

### Code Quality Requirements

| Requirement | Details |
|-------------|---------|
| **Clean Code** | Use meaningful variable names, functions, and comments |
| **Configuration** | API keys and model names should be in environment variables or a config file (not hardcoded) |
| **Error Handling** | Handle common errors gracefully (invalid files, API failures, no results) |
| **README** | Clear setup instructions that we can follow to run your project |

---

## Deliverables

1. **GitHub Repository**
   - Your complete project code
   - `requirements.txt` or `pyproject.toml` with all dependencies
   - `.env.example` file showing required environment variables
   - Sample documents for testing (at least 2 small text/PDF files)

2. **README.md** including:
   - What the project does
   - How to set up and run it (step-by-step)
   - What embedding model and vector store you chose, and why
   - What chunk size you chose, and why
   - Known limitations or things you'd improve with more time

3. **Working Demo**
   - The app should work when we follow your README instructions
   - Include 2–3 sample questions that work well with your sample documents

---

## Evaluation Criteria

| Category | Weight | What We Look For |
|----------|--------|-----------------|
| **Working Pipeline** | 30% | Does it actually work? Can we upload docs and get answers? |
| **Code Quality** | 25% | Clean, readable, well-structured Python code |
| **RAG Implementation** | 25% | Appropriate chunking, embedding, retrieval, and prompting |
| **Documentation** | 20% | Clear README with setup instructions and design decisions |

### Scoring Guide

| Score | Label | Description |
|-------|-------|-------------|
| **9–10** | **Exceptional** | Working app with clean architecture, good chunking/retrieval choices, excellent documentation. Shows clear understanding of RAG concepts. |
| **7–8** | **Strong** | Working app with good code quality. Solid RAG implementation with minor gaps. Good README. |
| **5–6** | **Adequate** | App works for basic cases. Some code quality or documentation issues. Shows fundamental understanding. |
| **3–4** | **Below Expectations** | Partially working or has significant bugs. Poor code structure. Missing documentation. |
| **1–2** | **Weak** | Non-functional or clearly copied from a tutorial without understanding. |

---

## Tech Stack Suggestions

You're free to choose your own tools, but here are some good options:

| Component | Options |
|-----------|---------|
| **Embedding Model** | OpenAI `text-embedding-3-small`, `all-MiniLM-L6-v2` (free, local) |
| **Vector Store** | ChromaDB (easiest), FAISS, or simple in-memory with numpy |
| **LLM** | OpenAI GPT-3.5/4, Anthropic Claude, or any open-source model |
| **UI** | Streamlit (simplest), Gradio, or Flask + HTML |
| **PDF Parsing** | PyPDF2, pdfplumber, or PyMuPDF |

---

## Sample Documents (Included for Testing)

You can use your own documents or make up simple ones. Here's a minimum you should include:

**Document 1: `sample_docs/company_faq.txt`**
```
Company FAQ

Q: What are the office hours?
A: Our office hours are Monday to Friday, 9 AM to 6 PM EST.

Q: What is the dress code?
A: Business casual. Jeans are acceptable on Fridays.

Q: How do I request time off?
A: Submit a request through the HR portal at least 2 weeks in advance.

Q: What benefits do we offer?
A: We offer health insurance, dental, vision, 401k matching up to 4%, 
and 20 days of paid time off per year.
```

**Document 2: `sample_docs/product_guide.txt`**
```
Product User Guide

Getting Started:
1. Create an account at app.example.com
2. Verify your email address
3. Complete the onboarding wizard

Features:
- Dashboard: View your analytics and recent activity
- Reports: Generate custom reports by date range
- Integrations: Connect with Slack, Jira, and GitHub
- API: RESTful API available for custom integrations (see docs.example.com)

Troubleshooting:
- If the dashboard doesn't load, clear your browser cache
- For API errors, check that your API key is valid
- Contact support@example.com for billing issues
```

### Sample Questions to Test
1. "What are the office hours?"
2. "How do I create an account?"
3. "What integrations are available?"
4. "What is the meaning of life?" ← should say "not in the documents"

---

## What We're NOT Looking For

- ❌ Beautiful UI (functional is sufficient)
- ❌ Support for every file format
- ❌ Advanced RAG techniques (hybrid search, re-ranking, etc.)
- ❌ Docker or deployment configuration
- ❌ Multi-user support or authentication

Focus on a **clean, working pipeline with good code quality**.

---

## Bonus Points (Not Required)

If you have extra time and want to stand out:

- **Conversation memory** — remember previous questions in the same session
- **Source highlighting** — show exactly which part of the document the answer came from
- **Multiple file upload** — let users upload several files at once
- **Basic evaluations** — show retrieval similarity scores alongside answers

---

## Questions?

If anything about the assignment is unclear, reach out to your interview coordinator. We'd rather you ask than make assumptions.
