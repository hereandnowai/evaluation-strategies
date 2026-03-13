# Coding Task: Basic RAG Pipeline

## Task Overview

The candidate should write a simple RAG (Retrieval-Augmented Generation) pipeline in Python. This tests their ability to connect the core components of a RAG system: document loading, chunking, embedding, storage, retrieval, and LLM generation.

**Duration:** 15–20 minutes  
**Difficulty:** Intermediate  
**Format:** Live coding (shared screen or shared IDE)

---

## Task Instructions (Give to Candidate)

> You have a list of text documents (provided below). Write a Python function that:
>
> 1. Splits the documents into chunks
> 2. Generates embeddings for each chunk
> 3. Stores them so they can be searched
> 4. Takes a user question, finds the most relevant chunks, and generates an answer using an LLM
>
> You can use any libraries you're familiar with (LangChain, LlamaIndex, OpenAI, etc.) or write it from scratch. Focus on getting a working pipeline — we'll discuss improvements after.

### Sample Documents (Provide to Candidate)

```python
documents = [
    {
        "title": "Remote Work Policy",
        "content": """Our company supports flexible remote work arrangements. Full-time employees 
        may work remotely up to 3 days per week after completing their 90-day probation period. 
        Remote work requests must be approved by direct managers. Employees must maintain 
        core working hours of 10 AM to 3 PM in their local timezone. A stable internet connection 
        and a dedicated workspace are required. Remote workers must attend all mandatory team 
        meetings via video call. The company provides a $500 annual stipend for home office setup."""
    },
    {
        "title": "Vacation Policy",
        "content": """All full-time employees receive 20 days of paid time off (PTO) per year, 
        accrued monthly. PTO requests must be submitted at least 2 weeks in advance for 
        vacations longer than 3 days. Unused PTO can be carried over up to a maximum of 
        5 days into the next year. Employees in their first year receive pro-rated PTO based 
        on their start date. National holidays are separate from PTO. Sick leave provides 
        an additional 10 days per year and does not require advance notice."""
    },
    {
        "title": "Engineering Practices",
        "content": """All code must be reviewed by at least one peer before merging. We use 
        GitHub for version control with a trunk-based development workflow. Feature branches 
        should be short-lived (max 3 days). All pull requests require passing CI tests before 
        merge. We deploy to production twice per week (Tuesday and Thursday). Hotfixes can be 
        deployed at any time with team lead approval. Code coverage must be maintained above 80%. 
        We use Python 3.11+ for backend services and React for frontend applications."""
    }
]

sample_questions = [
    "How many days of PTO do employees get?",
    "What are the requirements for remote work?",
    "How often does the engineering team deploy to production?"
]
```

---

## What to Look For

### Must-Have (Passing Score)

The candidate should produce a working pipeline that:

| Component | What to Check |
|-----------|--------------|
| **Text Splitting** | Splits documents into reasonable chunks (not dumping entire doc as one chunk) |
| **Embeddings** | Uses an embedding model (any — OpenAI, HuggingFace, sentence-transformers) |
| **Storage** | Stores embeddings in some searchable format (ChromaDB, FAISS, or even a Python list with manual cosine similarity) |
| **Retrieval** | Retrieves relevant chunks given a query |
| **Generation** | Sends retrieved context + question to an LLM and returns an answer |

### Nice-to-Have (Above Average)

| Feature | What It Shows |
|---------|--------------|
| Metadata preservation (document title with each chunk) | Production awareness |
| Chunk overlap | Understanding of retrieval quality |
| System prompt for grounding (only answer from context) | Hallucination prevention awareness |
| Error handling (API failures, empty retrieval) | Engineering maturity |
| Source citation in the answer | Real-world RAG experience |

---

## Example Solution (Interviewer Reference)

### Using LangChain

```python
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma
from langchain.chat_models import ChatOpenAI
from langchain.schema import Document, HumanMessage, SystemMessage

def build_rag_pipeline(documents: list[dict]) -> callable:
    """Build a simple RAG pipeline and return a query function."""
    
    # 1. Create LangChain Document objects with metadata
    docs = [
        Document(
            page_content=doc["content"],
            metadata={"title": doc["title"]}
        )
        for doc in documents
    ]
    
    # 2. Split into chunks
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50,
        separators=["\n\n", "\n", ". ", " "]
    )
    chunks = splitter.split_documents(docs)
    
    # 3. Create embeddings and store in vector DB
    embeddings = OpenAIEmbeddings()
    vectorstore = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings
    )
    
    # 4. Create retriever and LLM
    retriever = vectorstore.as_retriever(search_kwargs={"k": 3})
    llm = ChatOpenAI(model="gpt-3.5-turbo", temperature=0)
    
    # 5. Query function
    def query(question: str) -> str:
        # Retrieve relevant chunks
        relevant_docs = retriever.get_relevant_documents(question)
        
        # Build context
        context = "\n\n".join([
            f"[Source: {doc.metadata['title']}]\n{doc.page_content}"
            for doc in relevant_docs
        ])
        
        # Generate answer
        messages = [
            SystemMessage(content=(
                "Answer the question based ONLY on the following context. "
                "If the answer is not in the context, say 'I don't have enough information.'\n\n"
                f"Context:\n{context}"
            )),
            HumanMessage(content=question)
        ]
        
        response = llm.invoke(messages)
        return response.content
    
    return query

# Usage
query_fn = build_rag_pipeline(documents)
for q in sample_questions:
    print(f"Q: {q}")
    print(f"A: {query_fn(q)}\n")
```

### Without Frameworks (Manual Implementation)

```python
import numpy as np
from openai import OpenAI

client = OpenAI()

def chunk_text(text: str, chunk_size: int = 300, overlap: int = 50) -> list[str]:
    """Split text into overlapping chunks."""
    words = text.split()
    chunks = []
    for i in range(0, len(words), chunk_size - overlap):
        chunk = " ".join(words[i:i + chunk_size])
        if chunk:
            chunks.append(chunk)
    return chunks

def get_embeddings(texts: list[str]) -> list[list[float]]:
    """Get embeddings for a list of texts."""
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input=texts
    )
    return [item.embedding for item in response.data]

def cosine_similarity(a: list[float], b: list[float]) -> float:
    """Compute cosine similarity between two vectors."""
    a, b = np.array(a), np.array(b)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

def build_simple_rag(documents: list[dict]):
    """Build a simple RAG system without any framework."""
    # Chunk and embed all documents
    all_chunks = []
    for doc in documents:
        chunks = chunk_text(doc["content"])
        for chunk in chunks:
            all_chunks.append({"text": chunk, "title": doc["title"]})
    
    # Generate embeddings for all chunks
    chunk_texts = [c["text"] for c in all_chunks]
    chunk_embeddings = get_embeddings(chunk_texts)
    
    def query(question: str, top_k: int = 3) -> str:
        # Embed the question
        q_embedding = get_embeddings([question])[0]
        
        # Find most similar chunks
        similarities = [
            cosine_similarity(q_embedding, emb)
            for emb in chunk_embeddings
        ]
        top_indices = np.argsort(similarities)[-top_k:][::-1]
        
        # Build context
        context = "\n\n".join([
            f"[{all_chunks[i]['title']}]: {all_chunks[i]['text']}"
            for i in top_indices
        ])
        
        # Generate answer
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            temperature=0,
            messages=[
                {"role": "system", "content": (
                    "Answer based ONLY on the provided context. "
                    "If the answer isn't there, say so.\n\n"
                    f"Context:\n{context}"
                )},
                {"role": "user", "content": question}
            ]
        )
        return response.choices[0].message.content
    
    return query
```

---

## Scoring Rubric

| Score | Description |
|-------|-------------|
| **5** | Complete working pipeline with proper chunking, embeddings, retrieval, and generation. Good code structure, error handling, and source citations. Discusses improvements unprompted. |
| **4** | Working pipeline with all core components. Clean code. Minor gaps in polish. |
| **3** | Gets the pipeline mostly working. May struggle with one component but shows understanding of the overall flow. |
| **2** | Partial implementation. Knows the concepts but can't wire it together in code. |
| **1** | Cannot produce a functional RAG pipeline. |
