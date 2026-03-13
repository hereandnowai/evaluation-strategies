# Junior AI Engineer — Practical Questions

Use these practical questions during the interview. Each question starts simple and has follow-up probes to test depth. Adjust depth based on how the candidate responds.

---

## Question 1: Document Q&A Chatbot

### Main Question
> "How would you build a chatbot that can answer questions about a company's internal documents (HR policies, product specs, engineering guides)?"

### What a Good Answer Includes
1. Collect and parse the documents (PDF, Markdown, etc.)
2. Split them into chunks (explain what chunks are and why)
3. Generate embeddings for each chunk
4. Store embeddings in a vector database
5. When a user asks a question, embed the query
6. Retrieve the most similar chunks from the vector DB
7. Send the retrieved chunks + question to an LLM
8. Display the answer with source citations

### Follow-Up Probes

| Probe | What It Tests |
|-------|---------------|
| "Why do we split documents into chunks instead of embedding the whole document?" | Understanding of embedding model context limits and retrieval granularity |
| "How would you decide the chunk size?" | Trade-off awareness (too small = lost context, too large = too much noise) |
| "What happens if the answer isn't in any of the documents?" | Edge case handling — LLM should say "I don't know" not hallucinate |
| "How would you test that the chatbot is giving good answers?" | Evaluation awareness — manual testing, RAGAS, user feedback |
| "A user says the chatbot gave a wrong answer. How would you debug that?" | Debugging approach — check retrieval first, then generation |

### Scoring
| Score | Description |
|-------|-------------|
| **5** | Describes complete pipeline. Discusses chunking trade-offs, evaluation, and edge cases unprompted. |
| **4** | Solid pipeline description. Addresses follow-ups well. |
| **3** | Gets the basic pipeline right but needs prompting for trade-offs and edge cases. |
| **2** | Vague answer. Mentions "vector database" and "LLM" but can't explain the flow. |
| **1** | Cannot describe how to build a document chatbot. |

---

## Question 2: Embeddings and Retrieval

### Main Question
> "Can you explain what embeddings are and how they're used to find relevant documents?"

### What a Good Answer Includes
- Embeddings are numerical vector representations of text
- Semantically similar text has similar vector representations (close in vector space)
- An embedding model (like `text-embedding-ada-002` or `all-MiniLM-L6-v2`) converts text → vector
- To find relevant documents: embed the query, then find the closest vectors using cosine similarity or dot product
- This is why we use vector databases — they're optimized for similarity search

### Follow-Up Probes

| Probe | What It Tests |
|-------|---------------|
| "What's the difference between keyword search and embedding-based search?" | Semantic vs. lexical understanding |
| "A user searches for 'vacation policy' but the document says 'PTO guidelines.' Would keyword search find this? Would embedding search?" | Practical understanding of semantic matching |
| "What embedding models have you used? How would you choose one?" | Hands-on experience vs. theoretical knowledge |
| "What is the dimensionality of an embedding? Why does it matter?" | Technical depth — higher dimensions capture more information but cost more compute/storage |
| "Can you embed images? How?" | Multi-modal awareness (CLIP, etc.) |

### Scoring
| Score | Description |
|-------|-------------|
| **5** | Clear explanation with practical examples. Understands trade-offs. Has used multiple embedding models. |
| **4** | Good explanation. Understands semantic vs. keyword. Can name specific models. |
| **3** | Basic understanding. Knows embeddings are vectors. Can explain similarity search in simple terms. |
| **2** | Vague. "Embeddings represent text as numbers" but can't explain how retrieval works. |
| **1** | Cannot explain what embeddings are. |

---

## Question 3: Document Chunking

### Main Question
> "You have a 100-page PDF manual. How would you prepare it for a RAG system? Walk me through your chunking approach."

### What a Good Answer Includes
1. First, parse the PDF (extract text, handle tables and headers)
2. Split the text into chunks using a chunking strategy
3. Consider chunk size (typically 500–1500 tokens)
4. Add overlap between chunks (so information at boundaries isn't lost)
5. Preserve structure (keep headers, don't split mid-sentence)
6. Attach metadata (page number, section header, document title)

### Follow-Up Probes

| Probe | What It Tests |
|-------|---------------|
| "What chunk size would you use? Why?" | Reasoning about trade-offs |
| "Why do we need overlap between chunks?" | Understanding of boundary information loss |
| "The PDF has a large table spanning 2 pages. How do you handle that?" | Edge case awareness |
| "What's the difference between `CharacterTextSplitter` and `RecursiveCharacterTextSplitter` in LangChain?" | Framework-specific knowledge |
| "Would you chunk a FAQ document the same way as a narrative report?" | Understanding that chunking strategy depends on document type |

### Scoring
| Score | Description |
|-------|-------------|
| **5** | Detailed chunking strategy with reasoning. Discusses different approaches for different document types. Mentions metadata. |
| **4** | Good chunking explanation. Understands overlap and sizing trade-offs. |
| **3** | Knows about chunking basics. Can describe splitting documents. Misses some nuances. |
| **2** | Vague. "Split the document into parts." Cannot discuss chunk size or overlap. |
| **1** | Does not understand why or how documents need to be chunked. |

---

## Question 4: Prompt Engineering

### Main Question
> "You're building a RAG system and the LLM keeps making up information that isn't in the retrieved documents. How do you fix this?"

### What a Good Answer Includes
- Use a system prompt that instructs the LLM to only answer based on the provided context
- Include explicit instructions like "If the answer is not in the context, say 'I don't have enough information to answer this'"
- Set temperature to low (0 or 0.1) for factual accuracy
- Example prompt structure:
  ```
  You are a helpful assistant. Answer the question based ONLY on the following context.
  If the answer cannot be found in the context, say "I don't have enough information."
  
  Context: {retrieved_chunks}
  
  Question: {user_question}
  ```

### Follow-Up Probes

| Probe | What It Tests |
|-------|---------------|
| "What's the role of the 'temperature' parameter?" | LLM parameter understanding |
| "What's the difference between a system prompt and a user prompt?" | API/prompt engineering knowledge |
| "How would you structure the prompt if you retrieved 10 chunks?" | Context window management |
| "The LLM is still hallucinating even with your prompt. What else can you try?" | Advanced strategies — retrieval improvement, output validation, confidence scoring |

### Scoring
| Score | Description |
|-------|-------------|
| **5** | Clear explanation of prompt engineering for grounding. Discusses temperature, prompt structure, and fallback strategies. |
| **4** | Good understanding. Can write a grounding prompt. Knows about temperature. |
| **3** | Understands the concept. Mentions system prompt but can't write an effective one. |
| **2** | Vague. "Tell the LLM not to hallucinate." No practical approach. |
| **1** | Doesn't understand why hallucination happens or how to prevent it. |

---

## Question 5: Vector Databases

### Main Question
> "What is a vector database and why do we need one for a RAG system? Can't we just use a regular database?"

### What a Good Answer Includes
- A vector database is optimized for storing and searching high-dimensional vectors
- Regular databases use exact matching (SQL WHERE clauses), but we need similarity search
- Vector DBs use algorithms like HNSW or IVF for approximate nearest neighbor search
- They're fast for similarity queries even with millions of vectors
- Examples: ChromaDB, Pinecone, Weaviate, Qdrant, pgvector

### Follow-Up Probes

| Probe | What It Tests |
|-------|---------------|
| "Have you used any vector databases? Which ones?" | Hands-on experience |
| "What's the difference between ChromaDB and Pinecone?" | Knowledge of the ecosystem (local vs. managed, scale, pricing) |
| "What is cosine similarity? Why is it used for vector search?" | Mathematical understanding |
| "Could you use PostgreSQL with pgvector instead of a dedicated vector DB? When would you?" | Trade-off reasoning |
| "What is metadata filtering? Give me an example." | Practical usage — filter by document type, date, etc. |

### Scoring
| Score | Description |
|-------|-------------|
| **5** | Deep understanding. Has used vector DBs. Can compare options. Understands similarity search algorithms. |
| **4** | Good understanding. Has used at least one vector DB. Can explain why they're needed. |
| **3** | Knows what vector DBs are. Can name a few. Basic understanding of similarity search. |
| **2** | Has heard of vector databases but can't explain why they're needed. |
| **1** | Doesn't know what a vector database is. |
