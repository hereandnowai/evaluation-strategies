# Senior AI Engineer — System Design Questions

Practical system design problems for evaluating senior AI engineer candidates. Each problem should be presented as a whiteboard exercise where the candidate designs the architecture and explains their decisions.

---

## Problem 1: Enterprise RAG System for 10,000 PDFs

### Problem Statement

> A financial services company has 10,000 PDF research reports (5–200 pages each, totaling ~500GB). Analysts need to ask natural language questions and get accurate, sourced answers within 3 seconds. Reports are updated weekly with ~50 new documents. The system must support 200 concurrent analysts.

### Constraints
- Answers must cite specific pages/sections from source documents
- Latency requirement: < 3 seconds for query response
- Must handle tables, charts, and multi-column layouts in PDFs
- Compliance: no data can leave the company's infrastructure (no external API calls for sensitive data)
- Budget: reasonable cloud infrastructure (not unlimited)

### Expected Architecture (Strong Answer)

A strong candidate should cover most of the following:

```
1. Document Ingestion Pipeline
   ├── PDF parsing (PyMuPDF/Unstructured for tables & layout-aware extraction)
   ├── Chunking strategy (semantic chunking, ~512 tokens, with overlap)
   ├── Metadata extraction (date, author, report type, section headers)
   └── Batch processing with parallel workers

2. Embedding & Indexing
   ├── Embedding model selection (e.g., BGE-large, Cohere embed, or E5)
   ├── Vector database (Qdrant/Weaviate/pgvector with metadata filtering)
   ├── Hybrid index (dense + sparse/BM25)
   └── Incremental indexing for new documents

3. Retrieval Pipeline
   ├── Query preprocessing (query expansion, intent classification)
   ├── Hybrid search (vector + keyword)
   ├── Re-ranking (cross-encoder or Cohere rerank)
   ├── Metadata filtering (date range, report type)
   └── Source attribution (chunk → page → document mapping)

4. Generation
   ├── LLM selection (self-hosted or API with data agreements)
   ├── Prompt engineering with retrieved context
   ├── Citation generation from source metadata
   ├── Streaming response for UX
   └── Hallucination detection / grounding checks

5. Infrastructure
   ├── Caching layer (Redis for repeated queries)
   ├── Async ingestion pipeline (Celery/RQ)
   ├── Monitoring & logging (query quality metrics)
   └── A/B testing framework for retrieval experiments
```

### Follow-Up Probing Questions

1. **Chunking:** "You chose 512-token chunks. A report has a 3-page table. How do you handle that?"
2. **Embedding Model:** "Why that embedding model over alternatives? How would you evaluate embedding quality?"
3. **Hybrid Search:** "Walk me through how hybrid search works. How do you weight dense vs. sparse results?"
4. **Latency:** "Your re-ranking step adds 500ms. The user wants < 3s total. Where do you optimize?"
5. **Evaluation:** "How do you know your RAG system is returning good answers? What metrics would you track?"
6. **Failure Mode:** "An analyst reports that the system gave an answer citing a document that doesn't contain the information. How do you debug this?"
7. **On-Premise LLM:** "The company says no data can leave their infrastructure. What LLM do you use? What are the trade-offs?"

---

## Problem 2: AI Agent for Email Workflow Automation

### Problem Statement

> A company wants to build an AI agent that monitors a shared customer support inbox (500+ emails/day), categorizes incoming emails, drafts responses using internal knowledge bases, and routes complex issues to the right team. The agent should learn from corrections when support staff modify drafted responses.

### Constraints
- Must integrate with Gmail/Outlook API
- Knowledge base consists of 200+ support articles and a product FAQ
- Response accuracy must be high — incorrect auto-responses will be sent to real customers
- Must handle multi-turn email threads (replies, forwards)
- Must have human-in-the-loop for high-stakes responses
- Response time: draft should be ready within 30 seconds of email arrival

### Expected Architecture (Strong Answer)

```
1. Email Ingestion
   ├── Email API integration (polling or webhooks)
   ├── Thread parsing (identify new messages vs. replies)
   ├── Attachment handling (PDF, images)
   └── PII detection and redaction

2. Classification Agent
   ├── Intent classification (complaint, inquiry, feature request, billing, etc.)
   ├── Priority scoring (urgency detection)
   ├── Routing rules (which team handles which category)
   └── Confidence thresholds (high confidence → auto-route, low → human review)

3. Knowledge Retrieval
   ├── RAG pipeline over support articles
   ├── Historical similar ticket retrieval
   ├── Product documentation search
   └── Context assembly from email thread + knowledge

4. Response Generation Agent
   ├── Prompt engineering with company tone/style
   ├── Template selection based on category
   ├── Draft generation with citations
   ├── Confidence scoring on generated response
   └── Human-in-the-loop review queue

5. Learning Loop
   ├── Capture human edits to drafts
   ├── Fine-tuning dataset creation
   ├── Periodic model/prompt refinement
   └── Quality metrics tracking (edit rate, customer satisfaction)

6. Safety & Guardrails
   ├── Content filtering (no inappropriate responses)
   ├── Hallucination detection
   ├── Rate limiting (prevent spam)
   ├── Audit trail for all automated actions
   └── Kill switch for agent override
```

### Follow-Up Probing Questions

1. **Agent Loop Prevention:** "Your classification agent is uncertain. How do you prevent it from re-processing the same email in a loop?"
2. **Tool Calling:** "What tools does your agent have access to? How do you define the tool interfaces?"
3. **Confidence Thresholds:** "How do you set the threshold for auto-sending vs. human review? How does it change over time?"
4. **Multi-Turn:** "An email thread has 8 messages. How do you handle context window limits?"
5. **Learning Loop:** "You mentioned learning from corrections. Walk me through exactly how a human edit becomes a model improvement."
6. **Failure Mode:** "The agent sends an incorrect response to a VIP customer. What happens? How do you prevent this?"

---

## Problem 3: Knowledge Graph + LLM Reasoning System

### Problem Statement

> A pharmaceutical research organization wants to build a system that combines a knowledge graph of drugs, diseases, proteins, and clinical trials with an LLM to answer complex research questions like "Which drugs targeting protein X have shown efficacy in trials for disease Y?"

### Constraints
- Knowledge graph has ~5 million nodes and ~20 million relationships (Neo4j)
- Data sources: PubMed abstracts, clinical trial databases, internal research notes
- Questions require multi-hop reasoning across the graph
- Must show reasoning trace (how the answer was derived)
- Must handle ambiguous queries ("drugs like aspirin" — what does "like" mean?)
- Must update with new publications weekly

### Expected Architecture (Strong Answer)

```
1. Knowledge Graph Layer
   ├── Neo4j with typed nodes (Drug, Disease, Protein, ClinicalTrial, Publication)
   ├── Relationships (TARGETS, TREATS, INHIBITS, REFERENCED_IN, etc.)
   ├── Entity extraction from publications (NER pipeline)
   ├── Relationship extraction (RE models or LLM-based extraction)
   └── Graph quality / consistency checks

2. Query Understanding
   ├── Natural language → intent classification
   ├── Entity extraction from query (drug names, disease names, proteins)
   ├── Entity resolution / disambiguation (Neo4j lookup)
   ├── Query type classification (factual, multi-hop, exploratory)
   └── Ambiguity detection and clarification

3. Retrieval Strategy (Hybrid)
   ├── Cypher query generation for structured graph traversal
   │   ├── LLM-based text-to-Cypher
   │   ├── Template-based Cypher for common patterns
   │   └── Cypher validation and sanitization
   ├── Vector search for unstructured content (publication abstracts)
   ├── Result merging (graph results + vector results)
   └── Relevance scoring and ranking

4. Reasoning & Answer Generation
   ├── LLM with graph context + publication context
   ├── Multi-hop reasoning trace generation
   ├── Citation of graph paths and source publications
   ├── Uncertainty expression ("Based on 3 clinical trials...")
   └── Visualization of reasoning path (graph subgraph)

5. Data Pipeline
   ├── Weekly PubMed ingestion
   ├── NER + RE pipeline for new publications
   ├── Graph enrichment and validation
   ├── Embedding update for new content
   └── Monitoring for graph consistency
```

### Follow-Up Probing Questions

1. **Text-to-Cypher:** "How do you convert natural language to Cypher? What happens when the generated Cypher is invalid?"
2. **Entity Resolution:** "A user asks about 'aspirin.' The graph has 'Aspirin', 'Acetylsalicylic acid', and 'ASA.' How do you handle this?"
3. **Multi-Hop Reasoning:** "Walk me through how the system answers 'Which drugs targeting EGFR have trials for lung cancer with > 50% response rate?'"
4. **Hybrid Retrieval:** "When do you use the graph vs. vector search? How do you combine results?"
5. **Graph Quality:** "How do you handle contradictory information in the graph? Paper A says Drug X treats Disease Y, Paper B says it doesn't."
6. **Scaling:** "The graph grows to 50 million nodes. What performance issues do you anticipate? How do you address them?"
7. **Evaluation:** "How do you evaluate the accuracy of your text-to-Cypher generation? What metrics do you use?"
