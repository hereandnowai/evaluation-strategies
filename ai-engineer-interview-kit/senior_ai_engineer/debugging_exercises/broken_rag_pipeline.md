# Debugging Exercise: Broken RAG Pipeline

## Scenario

A junior engineer set up a RAG system for a company knowledge base. Users are reporting that **answers are frequently irrelevant or completely wrong**, even though the knowledge base contains the correct information. The system was working fine initially but quality degraded after a recent update.

Present this code and system description to the candidate. Ask them to **identify all issues and propose fixes**.

---

## System Description

- **Documents:** 2,000 internal wiki articles (Markdown format, 500–5,000 words each)
- **Vector DB:** ChromaDB (local)
- **Embedding Model:** `all-MiniLM-L6-v2` (384 dimensions)
- **LLM:** GPT-4 via OpenAI API
- **Framework:** LangChain

---

## The Broken Code

### Document Ingestion (`ingest.py`)

```python
from langchain.document_loaders import DirectoryLoader, TextLoader
from langchain.text_splitter import CharacterTextSplitter
from langchain.embeddings import HuggingFaceEmbeddings
from langchain.vectorstores import Chroma

def ingest_documents(docs_path: str, db_path: str):
    # Load all markdown files
    loader = DirectoryLoader(docs_path, glob="*.md", loader_cls=TextLoader)
    documents = loader.load()
    
    # Split documents
    splitter = CharacterTextSplitter(
        chunk_size=200,        # BUG 1: Chunk size way too small
        chunk_overlap=0,       # BUG 2: No overlap between chunks
        separator="\n"
    )
    chunks = splitter.split_documents(documents)
    
    # Create embeddings and store
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    # BUG 3: Overwrites existing DB instead of updating
    vectorstore = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory=db_path
    )
    vectorstore.persist()
    
    print(f"Ingested {len(chunks)} chunks")
    return vectorstore
```

### Query Pipeline (`query.py`)

```python
from langchain.chat_models import ChatOpenAI
from langchain.chains import RetrievalQA
from langchain.embeddings import HuggingFaceEmbeddings
from langchain.vectorstores import Chroma

def query_knowledge_base(question: str, db_path: str) -> str:
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    vectorstore = Chroma(
        persist_directory=db_path,
        embedding_function=embeddings
    )
    
    # BUG 4: Only retrieving 2 chunks — likely insufficient context
    retriever = vectorstore.as_retriever(search_kwargs={"k": 2})
    
    # BUG 5: No system prompt, no context instructions
    llm = ChatOpenAI(model="gpt-4", temperature=0.7)  # BUG 6: Temperature too high for factual QA
    
    chain = RetrievalQA.from_chain_type(
        llm=llm,
        chain_type="stuff",
        retriever=retriever,
        # BUG 7: return_source_documents=False — no citation ability
    )
    
    result = chain.run(question)
    return result

# Example usage
answer = query_knowledge_base(
    "What is our company's vacation policy?",
    "./chroma_db"
)
print(answer)
```

---

## All Bugs (Interviewer Reference)

| # | Bug | Impact | Difficulty |
|---|-----|--------|------------|
| 1 | `chunk_size=200` — Too small (200 chars, not tokens) | Chunks contain sentence fragments; context is lost | Easy |
| 2 | `chunk_overlap=0` — No overlap | Information at chunk boundaries is split; retrieval misses related content | Easy |
| 3 | `Chroma.from_documents` overwrites DB on re-runs | Duplicate or stale data after updates; all old data replaced | Medium |
| 4 | `k=2` — Only retrieving 2 chunks | Insufficient context for complex questions; may miss relevant info | Easy |
| 5 | No system prompt or RAG-specific instructions | LLM may hallucinate instead of sticking to retrieved context | Medium |
| 6 | `temperature=0.7` — Too high for factual QA | Introduces randomness in factual answers; inconsistent responses | Easy |
| 7 | `return_source_documents=False` (default) | Cannot verify answers against sources; no citation capability | Easy |

### Bonus Issues (Exceptional candidates will also notice)

| # | Issue | Impact |
|---|-------|--------|
| 8 | `CharacterTextSplitter` uses character count, not token count | Chunks may be much larger or smaller than intended in token space |
| 9 | No metadata preserved (source document, section headers) | Cannot filter or attribute results |
| 10 | No error handling on loader or embeddings | Silent failures on malformed files |
| 11 | Using `TextLoader` for Markdown — loses structure | Markdown headers, lists, and formatting are not leveraged for smart chunking |
| 12 | No evaluation or monitoring of retrieval quality | No way to detect quality degradation |
| 13 | `glob="*.md"` won't match files in subdirectories | Misses documents in nested folders |

---

## How to Run This Exercise

### Step 1: Present the Scenario (1 minute)
> "A RAG system for our internal knowledge base is returning irrelevant answers. It was working initially but has gotten worse over time. Here's the code. Can you identify what's wrong?"

### Step 2: Give Candidate the Code (8–10 minutes)
- Share both files (`ingest.py` and `query.py`)
- Let the candidate read through and identify issues
- Take notes on which bugs they find and in what order

### Step 3: Discuss Fixes (3–5 minutes)
- For each bug identified, ask: "How would you fix this?"
- Ask: "Are there any issues not in the code itself but in the overall approach?"
- Ask: "How would you prevent this kind of degradation in the future?"

---

## Scoring

| Score | Criteria |
|-------|----------|
| **5** | Finds 6+ bugs including bonus issues. Proposes fixes with clear reasoning. Suggests monitoring/evaluation to prevent future issues. |
| **4** | Finds 5–6 of the main bugs. Good fixes proposed. Mentions the need for evaluation. |
| **3** | Finds 3–4 bugs. Reasonable fixes but misses some important issues. |
| **2** | Finds 1–2 obvious bugs. Doesn't understand the broader implications. |
| **1** | Cannot identify meaningful issues in the code. |

---

## Example Strong Candidate Response

> "I see several issues here. First, the chunk size of 200 is in characters, not tokens, which means each chunk probably has only 40–50 tokens — way too small for meaningful context. I'd bump this to 1000–1500 characters or switch to a `RecursiveCharacterTextSplitter` with a token-based length function.
>
> Second, zero overlap means information that spans chunk boundaries gets split. I'd add 200 character overlap.
>
> Third, `Chroma.from_documents` recreates the collection each time. For updates, you should check if the collection exists and add only new documents, or use document IDs to update.
>
> On the retrieval side, k=2 is way too low. I'd start with k=5 or k=10, and add a re-ranking step.
>
> The temperature of 0.7 is too creative for factual QA. I'd set it to 0 or 0.1.
>
> Most importantly, there's no system prompt telling the LLM to only answer based on the provided context. Without that, it'll hallucinate. I'd add a prompt like 'Answer based only on the following context. If the answer isn't in the context, say you don't know.'
>
> For prevention, I'd add retrieval quality metrics — log the retrieval scores, track answer quality over time, and set up alerts when quality drops."
