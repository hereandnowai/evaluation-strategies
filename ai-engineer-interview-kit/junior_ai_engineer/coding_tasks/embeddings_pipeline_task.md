# Coding Task: Embeddings Pipeline Implementation

## Task Overview

The candidate should build a document embeddings pipeline that processes text documents, generates embeddings, and performs similarity search. This tests their understanding of embeddings, vector operations, and basic pipeline construction.

**Duration:** 15–20 minutes  
**Difficulty:** Intermediate  
**Format:** Live coding (shared screen or shared IDE)

---

## Task Instructions (Give to Candidate)

> Build a `DocumentIndex` class that:
>
> 1. Accepts text documents with metadata
> 2. Splits them into chunks
> 3. Generates embeddings for each chunk
> 4. Supports searching by similarity (given a query, return the top-K most similar chunks)
>
> You can use any embedding model (OpenAI, HuggingFace sentence-transformers, etc.).
> Focus on clean architecture — we want to see how you structure the code.

### Skeleton (Provide to Candidate)

```python
class DocumentIndex:
    def __init__(self, embedding_model: str = "all-MiniLM-L6-v2"):
        """Initialize the document index with an embedding model."""
        pass
    
    def add_document(self, text: str, metadata: dict = None) -> int:
        """
        Add a document to the index.
        Returns the number of chunks created.
        """
        pass
    
    def search(self, query: str, top_k: int = 3) -> list[dict]:
        """
        Search for the most relevant chunks given a query.
        Returns a list of dicts with 'text', 'score', and 'metadata'.
        """
        pass
    
    def get_stats(self) -> dict:
        """Return stats about the index (doc count, chunk count, etc.)."""
        pass


# Example usage:
index = DocumentIndex()

index.add_document(
    text="Python is a high-level programming language known for its readability...",
    metadata={"source": "python_intro.md", "category": "programming"}
)

index.add_document(
    text="Machine learning is a subset of artificial intelligence...",
    metadata={"source": "ml_basics.md", "category": "AI"}
)

results = index.search("What is Python used for?", top_k=2)
for result in results:
    print(f"Score: {result['score']:.3f} | Source: {result['metadata']['source']}")
    print(f"Text: {result['text'][:100]}...")
```

---

## What to Look For

### Must-Have (Passing Score)

| Component | What to Check |
|-----------|--------------|
| **Chunking** | Documents are split into manageable pieces (not stored as-is) |
| **Embedding Generation** | Uses a real embedding model to convert text → vectors |
| **Similarity Search** | Implements vector comparison (cosine similarity, dot product) |
| **Results Returned** | Returns results with scores, sorted by relevance |
| **Clean Code** | Class is well-structured with clear method boundaries |

### Nice-to-Have (Above Average)

| Feature | What It Shows |
|---------|--------------|
| **Configurable chunk size/overlap** | Understanding of chunking parameters |
| **Batch embedding** (embed all chunks at once vs. one-by-one) | Performance awareness |
| **Metadata carried through** to search results | Production-mindedness |
| **Type hints** on methods | Python best practices |
| **Edge case handling** (empty document, empty query, no results) | Robustness |

---

## Example Solution (Interviewer Reference)

```python
from sentence_transformers import SentenceTransformer
import numpy as np
from typing import Optional

class DocumentIndex:
    def __init__(self, embedding_model: str = "all-MiniLM-L6-v2"):
        """Initialize the document index with an embedding model."""
        self.model = SentenceTransformer(embedding_model)
        self.chunks: list[dict] = []       # {"text": str, "metadata": dict}
        self.embeddings: list[np.ndarray] = []
        self.doc_count = 0
    
    def _chunk_text(
        self, 
        text: str, 
        chunk_size: int = 200, 
        overlap: int = 50
    ) -> list[str]:
        """Split text into overlapping word-based chunks."""
        words = text.split()
        chunks = []
        start = 0
        while start < len(words):
            end = start + chunk_size
            chunk = " ".join(words[start:end])
            if chunk.strip():
                chunks.append(chunk)
            start += chunk_size - overlap
        return chunks if chunks else [text]  # fallback: return entire text if too short
    
    def add_document(
        self, 
        text: str, 
        metadata: Optional[dict] = None
    ) -> int:
        """Add a document to the index. Returns the number of chunks created."""
        if not text.strip():
            return 0
        
        metadata = metadata or {}
        self.doc_count += 1
        
        # Split into chunks
        text_chunks = self._chunk_text(text)
        
        # Generate embeddings in batch (efficient)
        embeddings = self.model.encode(text_chunks)
        
        # Store chunks and embeddings
        for chunk_text, embedding in zip(text_chunks, embeddings):
            self.chunks.append({
                "text": chunk_text,
                "metadata": {**metadata, "doc_id": self.doc_count}
            })
            self.embeddings.append(embedding)
        
        return len(text_chunks)
    
    def search(self, query: str, top_k: int = 3) -> list[dict]:
        """Search for the most relevant chunks given a query."""
        if not self.embeddings:
            return []
        
        # Embed the query
        query_embedding = self.model.encode([query])[0]
        
        # Calculate cosine similarity with all chunks
        similarities = []
        for i, emb in enumerate(self.embeddings):
            score = np.dot(query_embedding, emb) / (
                np.linalg.norm(query_embedding) * np.linalg.norm(emb)
            )
            similarities.append((i, float(score)))
        
        # Sort by similarity (descending) and take top_k
        similarities.sort(key=lambda x: x[1], reverse=True)
        top_results = similarities[:top_k]
        
        # Format results
        results = []
        for idx, score in top_results:
            results.append({
                "text": self.chunks[idx]["text"],
                "score": score,
                "metadata": self.chunks[idx]["metadata"]
            })
        
        return results
    
    def get_stats(self) -> dict:
        """Return stats about the index."""
        return {
            "document_count": self.doc_count,
            "chunk_count": len(self.chunks),
            "embedding_dimensions": len(self.embeddings[0]) if self.embeddings else 0
        }


# Demo
if __name__ == "__main__":
    index = DocumentIndex()
    
    index.add_document(
        text="Python is a high-level programming language known for its readability. "
             "It is widely used in web development, data science, and artificial intelligence. "
             "Python supports multiple programming paradigms including procedural, "
             "object-oriented, and functional programming.",
        metadata={"source": "python_intro.md", "category": "programming"}
    )
    
    index.add_document(
        text="Machine learning is a subset of artificial intelligence that enables "
             "systems to learn from data. Common approaches include supervised learning, "
             "unsupervised learning, and reinforcement learning. Popular frameworks "
             "include TensorFlow, PyTorch, and scikit-learn.",
        metadata={"source": "ml_basics.md", "category": "AI"}
    )
    
    results = index.search("What is Python used for?", top_k=2)
    for r in results:
        print(f"Score: {r['score']:.3f} | Source: {r['metadata']['source']}")
        print(f"Text: {r['text'][:100]}...\n")
    
    print("Stats:", index.get_stats())
```

---

## Follow-Up Discussion (After Coding)

After the candidate finishes (or time runs out), discuss:

1. **"What would you change to make this production-ready?"**
   - Expected: Use a real vector DB (ChromaDB, FAISS), add persistence, error handling, batch processing
   
2. **"How would this perform with 1 million documents?"**
   - Expected: In-memory storage won't scale. Need a proper vector DB with ANN algorithms (HNSW, IVF).
   
3. **"How would you add filtering? E.g., 'search only programming documents'"**
   - Expected: Metadata filtering on the search — filter chunks by category before (or during) similarity search

---

## Scoring Rubric

| Score | Description |
|-------|-------------|
| **5** | Complete, clean implementation with proper chunking, batch embedding, and similarity search. Good edge case handling. Discusses scaling improvements unprompted. |
| **4** | Working implementation with all core components. Clean code structure. Minor gaps. |
| **3** | Gets most of it working. May have a bug or miss one component but shows clear understanding. |
| **2** | Partial implementation. Understands the concept but struggles with the code. |
| **1** | Cannot produce a meaningful implementation. |
