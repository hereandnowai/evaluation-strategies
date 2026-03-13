# Debugging Exercise: Agent Failure Scenario

## Scenario

An AI agent is deployed to help data analysts generate SQL queries from natural language and execute them against a data warehouse. The agent has been running in production, but the operations team is seeing the following problems:

1. **The agent sometimes enters an infinite loop**, calling the same tool repeatedly
2. **Token costs have spiked 5x** in the last week
3. **Some queries are taking 30+ seconds** to return (SLA is 10 seconds)
4. **The agent occasionally generates and executes destructive SQL** (DELETE/DROP statements)

Present this code to the candidate. Ask them to **identify the root causes and propose fixes**.

---

## The Broken Agent Code

```python
from langchain.agents import create_openai_functions_agent, AgentExecutor
from langchain.chat_models import ChatOpenAI
from langchain.tools import tool
from langchain.prompts import ChatPromptTemplate, MessagesPlaceholder
import sqlalchemy
import json

# Database connection
engine = sqlalchemy.create_engine("postgresql://user:pass@db-host:5432/warehouse")

@tool
def execute_sql(query: str) -> str:
    """Execute a SQL query against the data warehouse and return results."""
    # BUG 1: No SQL validation — allows DELETE, DROP, UPDATE, INSERT
    # BUG 2: No query timeout
    with engine.connect() as conn:
        try:
            result = conn.execute(sqlalchemy.text(query))
            rows = result.fetchall()
            # BUG 3: No result size limit — could return millions of rows
            return json.dumps([dict(row._mapping) for row in rows], default=str)
        except Exception as e:
            # BUG 4: Returns full error to agent — may cause retry loops
            return f"Error: {str(e)}"

@tool
def get_schema(table_name: str) -> str:
    """Get the schema of a database table."""
    with engine.connect() as conn:
        result = conn.execute(sqlalchemy.text(
            f"SELECT column_name, data_type FROM information_schema.columns "
            f"WHERE table_name = '{table_name}'"  # BUG 5: SQL injection vulnerability
        ))
        return json.dumps([dict(row._mapping) for row in result.fetchall()])

@tool
def list_tables() -> str:
    """List all available tables in the data warehouse."""
    with engine.connect() as conn:
        result = conn.execute(sqlalchemy.text(
            "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'"
        ))
        return json.dumps([row[0] for row in result.fetchall()])

# Agent setup
llm = ChatOpenAI(model="gpt-4", temperature=0)

prompt = ChatPromptTemplate.from_messages([
    # BUG 6: System prompt is too vague — no guardrails or instructions
    ("system", "You are a helpful SQL assistant. Help users query the data warehouse."),
    ("human", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"),
])

agent = create_openai_functions_agent(llm, [execute_sql, get_schema, list_tables], prompt)

# BUG 7: No max_iterations — agent can loop forever
# BUG 8: No max_execution_time — no timeout on the entire agent run
executor = AgentExecutor(
    agent=agent,
    tools=[execute_sql, get_schema, list_tables],
    verbose=True,
    # BUG 9: handle_parsing_errors=True causes silent retries
    handle_parsing_errors=True,
)

def ask_data_question(question: str) -> str:
    # BUG 10: No input validation or sanitization
    result = executor.invoke({"input": question})
    return result["output"]
```

---

## All Bugs (Interviewer Reference)

### Critical Security Issues

| # | Bug | Impact | Severity |
|---|-----|--------|----------|
| 1 | No SQL validation (allows DELETE/DROP/UPDATE) | Agent can execute destructive SQL against production DB | 🔴 Critical |
| 5 | SQL injection in `get_schema` (f-string interpolation) | Malicious input can execute arbitrary SQL | 🔴 Critical |
| 10 | No input validation | Users can instruct the agent to do harmful things | 🟡 High |

### Performance Issues

| # | Bug | Impact | Severity |
|---|-----|--------|----------|
| 2 | No query timeout on SQL execution | Expensive queries can run indefinitely | 🟡 High |
| 3 | No result size limit | Returning millions of rows overflows memory and tokens | 🟡 High |
| 7 | No `max_iterations` on AgentExecutor | Agent can loop forever, consuming tokens | 🟡 High |
| 8 | No `max_execution_time` on AgentExecutor | No overall timeout; request hangs indefinitely | 🟡 High |

### Quality & Reliability Issues

| # | Bug | Impact | Severity |
|---|-----|--------|----------|
| 4 | Full error returned to agent | Error messages confuse the agent into retry loops | 🟠 Medium |
| 6 | System prompt too vague | No guardrails on what SQL the agent should generate | 🟠 Medium |
| 9 | `handle_parsing_errors=True` without logging | Silent retries waste tokens without visibility | 🟠 Medium |

### Bonus Issues

| # | Issue | Impact |
|---|-------|--------|
| 11 | No logging or observability | Cannot debug issues in production |
| 12 | No cost tracking | Cannot attribute or limit token usage |
| 13 | No caching for repeated queries | Same questions generate new LLM calls each time |
| 14 | No rate limiting | A single user can exhaust API budget |
| 15 | Database credentials hardcoded in connection string | Security vulnerability |
| 16 | No read-only database connection | Should use a read replica with read-only user |

---

## How to Run This Exercise

### Step 1: Present the Problems (1 minute)
> "This agent helps analysts query a data warehouse using natural language. The team reports: infinite loops, 5x token cost spike, slow responses, and occasionally destructive SQL execution. Here's the code — what's wrong?"

### Step 2: Give Candidate the Code (8–10 minutes)
- Share the full code
- Let them read and identify issues
- Note which issues they prioritize (security first = good sign)

### Step 3: Discuss Prioritized Fixes (3–5 minutes)
- "Which of these would you fix first and why?"
- "How would you prevent the destructive SQL issue permanently?"
- "How would you monitor this agent in production?"

---

## Expected Fix Proposals

### Fix for SQL Validation (Bug 1)
```python
BLOCKED_KEYWORDS = {'DELETE', 'DROP', 'UPDATE', 'INSERT', 'ALTER', 'TRUNCATE', 'CREATE'}

@tool
def execute_sql(query: str) -> str:
    """Execute a READ-ONLY SQL query against the data warehouse."""
    # Validate query
    query_upper = query.upper().strip()
    if any(kw in query_upper for kw in BLOCKED_KEYWORDS):
        return "Error: Only SELECT queries are allowed."
    if not query_upper.startswith("SELECT"):
        return "Error: Query must start with SELECT."
    
    with engine.connect() as conn:
        try:
            result = conn.execute(
                sqlalchemy.text(query).execution_options(timeout=10)  # 10 second timeout
            )
            rows = result.fetchmany(100)  # Limit to 100 rows
            return json.dumps([dict(row._mapping) for row in rows], default=str)
        except Exception as e:
            return "Error: Query failed. Please try a simpler query."
```

### Fix for Agent Guardrails (Bugs 6, 7, 8)
```python
prompt = ChatPromptTemplate.from_messages([
    ("system", """You are a SQL query assistant for our data warehouse.

RULES:
- ONLY generate SELECT queries. Never generate DELETE, DROP, UPDATE, INSERT, or ALTER.
- Always use LIMIT to restrict results (max 100 rows).
- If unsure about a table schema, use the get_schema tool first.
- If a query fails, try to simplify it. Do not retry the exact same query.
- If you cannot answer after 3 attempts, say so clearly.
"""),
    ("human", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"),
])

executor = AgentExecutor(
    agent=agent,
    tools=[execute_sql, get_schema, list_tables],
    verbose=True,
    max_iterations=5,           # Prevent infinite loops
    max_execution_time=30,      # 30-second overall timeout
    handle_parsing_errors="Check your output format and try again.",
)
```

---

## Scoring

| Score | Criteria |
|-------|----------|
| **5** | Identifies security issues first. Finds 7+ bugs. Proposes robust fixes including read-only DB user, SQL validation, agent guardrails, and monitoring. Discusses production hardening. |
| **4** | Finds 5–6 bugs including security issues. Good fix proposals. Mentions monitoring. |
| **3** | Finds 3–4 bugs. Addresses the loop issue and SQL safety. Basic fix proposals. |
| **2** | Finds 1–2 bugs. Doesn't prioritize security. Vague fix proposals. |
| **1** | Cannot identify meaningful issues. Doesn't recognize the security risks. |
