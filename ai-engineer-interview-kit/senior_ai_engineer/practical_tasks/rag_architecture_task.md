# Practical Task: RAG Architecture Design

## Scenario

You are the lead AI engineer at a legal technology company. The company has **50,000 legal contracts** (PDF format, 2–100 pages each) stored across multiple jurisdictions and practice areas. Lawyers need to:

1. Search contracts by specific clause types (indemnification, termination, liability caps)
2. Ask natural language questions like "Which contracts have an auto-renewal clause with less than 90 days notice?"
3. Compare similar clauses across multiple contracts
4. Get answers with exact citations (document name, page, paragraph)

### Technical Constraints

- Response latency: **< 5 seconds** for single-document queries, **< 15 seconds** for cross-document comparisons
- Must support **50 concurrent users**
- Contracts contain **tables, headers, nested numbering** (Section 3.1.a.ii)
- Some contracts are **scanned PDFs** (OCR required for ~20% of documents)
- Data must remain **on-premise** (no external API calls with contract data)
- New contracts are added daily (~20/day)

---

## Task for Candidate

> "Design the complete architecture for this system. Whiteboard the components, data flow, and explain your technology choices. You have 15 minutes."

---

## Evaluation Criteria

### Must-Cover Areas (Required for a passing score)

| Area | What to Look For |
|------|-----------------|
| **Document Processing** | How do they handle scanned PDFs vs. native PDFs? Do they mention OCR? |
| **Chunking Strategy** | Do they consider preserving clause boundaries? Table handling? |
| **Embedding Selection** | Do they choose an appropriate embedding model? Justify dimensionality? |
| **Vector Database** | Which one? Why? Do they discuss metadata filtering? |
| **Retrieval** | Do they mention hybrid search? Re-ranking? Filtering by clause type? |
| **Citation** | How do they map retrieved chunks back to exact page/paragraph? |
| **On-Premise LLM** | Do they address the on-premise constraint? Which model? |

### Nice-to-Have Areas (Differentiators for top candidates)

| Area | What to Look For |
|------|-----------------|
| **Clause Classification** | Pre-processing pipeline to auto-tag clause types |
| **Cross-Document Comparison** | Architecture for comparing similar clauses across contracts |
| **Evaluation Pipeline** | How do they measure retrieval quality and answer accuracy? |
| **Incremental Indexing** | How do they handle the 20 new contracts/day without full re-index? |
| **Caching** | Repeated queries or common clause searches cached |
| **Monitoring** | Query latency tracking, retrieval quality dashboards |

---

## Example Strong Answer

```
Document Processing Layer:
├── Native PDF: PyMuPDF or pdfplumber for layout-aware extraction
├── Scanned PDF: Tesseract OCR or Azure Document Intelligence (on-prem)
├── Clause boundary detection: regex + LLM-based section parsing
├── Table extraction: Camelot or pdfplumber with table detection
└── Metadata extraction: contract date, parties, jurisdiction, type

Chunking & Embedding:
├── Semantic chunking respecting clause boundaries
├── Chunk size: ~500 tokens with section header prepended
├── Embedding model: BGE-large or E5-large (self-hosted)
├── Store: chunk text, embedding, metadata (doc_id, page, section, clause_type)
└── Incremental: only embed new/modified documents

Vector DB + Index:
├── Qdrant or Weaviate (on-premise deployment)
├── Hybrid index: dense vectors + BM25 for keyword matching
├── Metadata filters: clause_type, jurisdiction, date_range
└── Cross-document: shared collection with group-by capability

Retrieval Pipeline:
├── Query → intent classification (single-doc vs cross-doc)
├── Hybrid search (dense + sparse) with metadata filters
├── Cross-encoder re-ranking (top 20 → top 5)
├── Citation assembly: chunk → section → page → document
└── Comparison mode: retrieve similar clauses, present side-by-side

Generation:
├── On-premise LLM: Llama 3, Mixtral, or similar (vLLM serving)
├── Prompt: system context + retrieved clauses + user question
├── Structured output: answer + citations + confidence
└── Grounding check: verify answer is supported by retrieved context
```

---

## Scoring Rubric

| Score | Description |
|-------|-------------|
| **5 — Exceptional** | Complete architecture covering all must-have areas plus several differentiators. Clear reasoning for every choice. Addresses edge cases unprompted. |
| **4 — Strong** | Solid architecture covering all must-have areas. Good technology choices with reasoning. Addresses edge cases when prompted. |
| **3 — Adequate** | Covers most must-have areas but misses 1–2. Reasonable choices but limited depth on trade-offs. |
| **2 — Below Expectations** | Missing several must-have areas. Vague technology choices. Cannot explain trade-offs. |
| **1 — Weak** | Cannot produce a coherent architecture. No understanding of RAG system components. |
