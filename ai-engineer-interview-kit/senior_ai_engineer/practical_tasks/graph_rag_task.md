# Practical Task: GraphRAG System Design

## Scenario

You are building a **knowledge management system** for a large consulting firm. The firm has:

- **15,000+ project reports** spanning 10 years of consulting engagements
- **5,000+ employee profiles** with expertise areas, certifications, and project history
- **Client relationships** spanning industries (finance, healthcare, tech, manufacturing)
- **Methodologies and frameworks** developed internally

The system must answer complex questions such as:
- "Who in our firm has experience with AI transformation in healthcare AND has worked with Client X?"
- "What methodologies have we used for supply chain optimization in manufacturing? Which were most successful?"
- "Find all projects related to risk management in financial services from the last 3 years and summarize the key insights."

### Why a Graph?

These questions require **multi-hop reasoning across entities and relationships** that a simple vector search cannot handle. The system needs to understand connections between people, projects, clients, industries, and methodologies.

### Technical Constraints

- Must combine **structured knowledge graph** (Neo4j) with **unstructured text search** (vector DB)
- Must handle queries that require both **graph traversal** and **semantic search**
- Must support **natural language** input (no Cypher knowledge required for end users)
- Must handle **ambiguous entity references** ("the cloud migration project for the bank in NYC" → which specific project?)
- Must provide **explainable results** showing the reasoning path
- Response time: **< 10 seconds** for most queries

---

## Task for Candidate

> "Design the complete GraphRAG architecture. Show me the knowledge graph schema, ingestion pipeline, query processing flow, and how graph and vector retrieval work together. You have 15 minutes."

---

## Evaluation Criteria

### Must-Cover Areas

| Area | What to Look For |
|------|-----------------|
| **Graph Schema Design** | Node types, relationship types, properties. Is the schema appropriate for the queries? |
| **Data Ingestion** | How do they extract entities/relationships from unstructured reports? |
| **Text-to-Cypher** | How do they convert natural language queries to Cypher? Fallback strategies? |
| **Hybrid Retrieval** | When to use graph vs. vector? How are results combined? |
| **Entity Resolution** | How do they handle ambiguous references to people, projects, clients? |
| **Explainability** | How do they show the reasoning path to the user? |

### Nice-to-Have Areas

| Area | What to Look For |
|------|-----------------|
| **Graph Embeddings** | Using node2vec or GraphSAGE for graph-aware embeddings |
| **Community Detection** | Using graph algorithms to identify expertise clusters |
| **Incremental Updates** | How the graph evolves as new projects are completed |
| **Access Control** | Different visibility rules for different users/clients |
| **Evaluation** | Metrics for graph quality in retrieval accuracy |

---

## Example Strong Answer

### Knowledge Graph Schema (Neo4j)

```cypher
// Node Types
(:Employee {name, title, department, joined_date, expertise_areas[]})
(:Project {name, description, start_date, end_date, status, industry, outcome_rating})
(:Client {name, industry, size, region})
(:Methodology {name, description, applicable_domains[]})
(:Skill {name, category})
(:Report {title, date, summary, file_path})
(:Industry {name})

// Relationships
(:Employee)-[:WORKED_ON {role, duration}]->(:Project)
(:Employee)-[:HAS_SKILL {proficiency_level}]->(:Skill)
(:Employee)-[:AUTHORED]->(:Report)
(:Project)-[:FOR_CLIENT]->(:Client)
(:Project)-[:IN_INDUSTRY]->(:Industry)
(:Project)-[:USED_METHODOLOGY]->(:Methodology)
(:Project)-[:PRODUCED]->(:Report)
(:Client)-[:IN_INDUSTRY]->(:Industry)
(:Methodology)-[:APPLICABLE_TO]->(:Industry)
```

### Architecture

```
1. Ingestion Pipeline
   ├── Entity Extraction (from project reports)
   │   ├── NER for people, organizations, technologies
   │   ├── LLM-based relationship extraction
   │   ├── Entity resolution (merge duplicate entities)
   │   └── Human validation for critical entities
   ├── Graph Population
   │   ├── Neo4j bulk import for initial load
   │   ├── Incremental updates via API
   │   └── Consistency checks (orphan nodes, duplicate relationships)
   └── Text Indexing
       ├── Report chunking (section-aware)
       ├── Embedding generation
       └── Vector DB indexing (with graph node IDs as metadata)

2. Query Processing
   ├── Query Analysis
   │   ├── Intent classification (entity lookup, multi-hop, comparison, search)
   │   ├── Entity extraction from query
   │   ├── Entity resolution against graph
   │   └── Query routing (graph-only, vector-only, hybrid)
   ├── Graph Retrieval Path
   │   ├── Template-based Cypher for common query patterns
   │   ├── LLM-based text-to-Cypher for complex queries
   │   ├── Cypher validation (syntax + safety)
   │   └── Graph result extraction (nodes, paths, aggregations)
   ├── Vector Retrieval Path
   │   ├── Semantic search over report chunks
   │   ├── Metadata filtering using graph context
   │   └── Re-ranking with cross-encoder
   └── Result Fusion
       ├── Combine graph results (structured) with vector results (unstructured)
       ├── Rank by relevance and completeness
       └── Generate reasoning trace

3. Answer Generation
   ├── LLM with combined graph + text context
   ├── Structured response: answer + reasoning path + sources
   ├── Graph visualization of relevant subgraph
   └── Confidence scoring
```

---

## Follow-Up Probing Questions

1. **Text-to-Cypher:** "Show me how you'd convert 'Who has worked on AI projects for healthcare clients?' into a Cypher query. What if the LLM generates invalid Cypher?"

   **Expected answer:**
   ```cypher
   MATCH (e:Employee)-[:WORKED_ON]->(p:Project)-[:IN_INDUSTRY]->(i:Industry {name: 'Healthcare'})
   WHERE 'AI' IN p.tags OR p.description CONTAINS 'AI'
   RETURN e.name, p.name, p.description
   ```
   Fallback: template matching, retry with error context, or decompose into simpler queries.

2. **Entity Resolution:** "A user asks about 'the Morgan Stanley project.' There are 12 projects for Morgan Stanley in the graph. How do you disambiguate?"

3. **Multi-Hop Query:** "Walk me through how the system answers: 'Find consultants who have experience with both risk management in finance AND digital transformation in healthcare.'"

4. **Graph vs. Vector:** "When would you use pure graph retrieval vs. pure vector search vs. hybrid? Give me examples of each."

5. **Graph Quality:** "How do you ensure the knowledge graph stays accurate over time? What quality metrics do you track?"

6. **Scale:** "The firm grows to 50,000 projects and 20,000 employees. What performance issues do you anticipate with Neo4j? How do you address them?"

---

## Scoring Rubric

| Score | Description |
|-------|-------------|
| **5 — Exceptional** | Well-designed graph schema, clear hybrid retrieval strategy, text-to-Cypher with fallbacks, entity resolution, and explainability. Discusses graph maintenance and quality. |
| **4 — Strong** | Good graph schema and retrieval strategy. Understands text-to-Cypher challenges. Addresses entity resolution when prompted. |
| **3 — Adequate** | Basic graph schema. Can describe the concept of graph + vector hybrid but lacks detail on implementation. Limited text-to-Cypher experience. |
| **2 — Below Expectations** | Vague understanding of knowledge graphs. Cannot design a schema. No practical Cypher experience. |
| **1 — Weak** | No understanding of graph databases or how they integrate with LLMs. |
