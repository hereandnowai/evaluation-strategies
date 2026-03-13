# Debugging Exercise: Simple Pipeline Bug

## Scenario

A junior developer wrote a simple document Q&A pipeline. Users are reporting that:

1. **Answers are completely wrong** — the retrieved context doesn't match the questions
2. **Some documents are missing** from the search results
3. **The system crashes** on certain queries

Present this code to the candidate. Ask them to **find all the bugs and explain how to fix them**.

**Duration:** 10 minutes

---

## The Buggy Code (Give to Candidate)

```python
from openai import OpenAI
import json

client = OpenAI()

# Our "database" of documents
documents = [
    {"id": 1, "title": "Refund Policy", "content": "Customers can request a refund within 30 days of purchase. Refunds are processed within 5-7 business days. Digital products are non-refundable after download."},
    {"id": 2, "title": "Shipping Info", "content": "Standard shipping takes 5-7 business days. Express shipping is available for an additional $15 and arrives in 2-3 days. Free shipping on orders over $50."},
    {"id": 3, "title": "Account Setup", "content": "Create an account by providing your email and a password with at least 8 characters. Two-factor authentication is recommended. You can link multiple payment methods."},
]

def get_embedding(text):
    """Generate embedding for a text string."""
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input=text
    )
    return response.data[0].embedding

def cosine_similarity(vec_a, vec_b):
    """Calculate cosine similarity between two vectors."""
    dot_product = sum(a * b for a, b in zip(vec_a, vec_b))
    magnitude_a = sum(a ** 2 for a in vec_a) ** 0.5
    magnitude_b = sum(b ** 2 for b in vec_b) ** 0.5
    # BUG 1: No division-by-zero protection
    return dot_product / (magnitude_a * magnitude_b)

# Pre-compute embeddings for documents
doc_embeddings = {}
for doc in documents:
    # BUG 2: Only embedding the title, not the content!
    doc_embeddings[doc["id"]] = get_embedding(doc["title"])

def find_relevant_docs(query, top_k=1):
    """Find the most relevant document for a query."""
    query_embedding = get_embedding(query)
    
    scores = []
    for doc in documents:
        similarity = cosine_similarity(query_embedding, doc_embeddings[doc["id"]])
        scores.append((doc, similarity))
    
    # BUG 3: Sorting ascending instead of descending — returns LEAST relevant doc
    scores.sort(key=lambda x: x[1])
    
    # BUG 4: Returns top_k but top_k defaults to 1 — may miss relevant context
    return [item[0] for item in scores[:top_k]]

def answer_question(question):
    """Answer a question using the document database."""
    relevant_docs = find_relevant_docs(question)
    
    # BUG 5: Using f-string but not including the actual question in the LLM prompt
    context = "\n".join([doc["content"] for doc in relevant_docs])
    
    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": "Answer the question based on the context provided."},
            # BUG 6: Only sending context, not the actual question!
            {"role": "user", "content": context}
        ],
        temperature=0.9  # BUG 7: Temperature too high for factual QA
    )
    
    return response.choices[0].message.content

# Test
print(answer_question("How long does shipping take?"))
print(answer_question("Can I get a refund on a digital product?"))
print(answer_question(""))  # BUG 8: Empty query — will crash or give nonsense
```

---

## All Bugs (Interviewer Reference)

| # | Bug | Location | Impact | Difficulty |
|---|-----|----------|--------|------------|
| 1 | No division-by-zero protection in `cosine_similarity` | `cosine_similarity()` | Crashes if either vector is all zeros | Easy |
| 2 | Embedding only the title, not the content | `doc_embeddings` loop | Retrieval is based on title similarity, not content — completely wrong matches | **Critical** |
| 3 | Sorting ascending (least relevant first) | `find_relevant_docs()` | Returns the LEAST relevant document instead of the most relevant | **Critical** |
| 4 | `top_k=1` — only returns 1 document | `find_relevant_docs()` | May miss relevant context; should return at least 2–3 | Easy |
| 5 | Context built but question not included in prompt | `answer_question()` | LLM only sees the context, not what to answer | **Critical** |
| 6 | User message only contains context, no question | `answer_question()` | Same as above — LLM doesn't know what to answer | **Critical** |
| 7 | `temperature=0.9` | `answer_question()` | Too creative for factual QA — use 0 or 0.1 | Easy |
| 8 | No empty query handling | `answer_question()` | Empty query will produce embedding and match randomly | Easy |

---

## How to Run This Exercise

### Step 1: Present the Scenario (1 minute)
> "A developer wrote this Q&A system. Users report wrong answers, missing documents, and crashes. Can you find the bugs?"

### Step 2: Give the Code (7–8 minutes)
- Let the candidate read through methodically
- Note which bugs they find and in what order
- Don't give hints unless they're completely stuck after 5 minutes

### Step 3: Discuss Fixes (2–3 minutes)
- For each bug found, ask how they'd fix it
- Ask: "Which bug is the most critical to fix first?"
- Ask: "How would you test to make sure these bugs don't come back?"

---

## Expected Fixes

### Fix for Bug 2 (Critical — embed content, not title)
```python
doc_embeddings[doc["id"]] = get_embedding(doc["title"] + " " + doc["content"])
```

### Fix for Bug 3 (Critical — sort descending)
```python
scores.sort(key=lambda x: x[1], reverse=True)
```

### Fix for Bugs 5 & 6 (Critical — include the question)
```python
response = client.chat.completions.create(
    model="gpt-3.5-turbo",
    messages=[
        {"role": "system", "content": (
            "Answer the question based ONLY on the context below. "
            "If the answer isn't in the context, say 'I don't know.'\n\n"
            f"Context:\n{context}"
        )},
        {"role": "user", "content": question}  # Actually include the question!
    ],
    temperature=0
)
```

---

## Scoring

| Score | Criteria |
|-------|----------|
| **5** | Finds all critical bugs (2, 3, 5/6) plus most minor bugs. Proposes clean fixes. Discusses prevention (testing, code review). |
| **4** | Finds all critical bugs. Good fixes. Finds some minor bugs. |
| **3** | Finds 2 of the 3 critical bugs. Reasonable fixes. |
| **2** | Finds 1 critical bug. Struggles to trace the data flow. |
| **1** | Cannot identify meaningful bugs. Does not understand the code. |
