# Fintrik: Technical Architecture

## 1. High-Level System Overview

Fintrik follows a **Client-Server-Agent model**.  
The architecture is designed to handle asynchronous data ingestion (SMS/PDF) while providing a real-time, synchronous user experience for financial tracking.

---

## 2. Component Breakdown

### A. The Ingestion Layer (The Sensors)

#### Android SMS Listener
- Background service using a BroadcastReceiver
- Filters financial SMS headers
- Securely forwards message body to backend

#### File Upload Service
- React / Next.js interface
- Handles `multipart/form-data`
- Uploads PDF bank statements to Supabase Storage

#### Manual Entry API
- REST / GraphQL endpoints
- Allows user-initiated transaction entry

---

### B. The Processing Layer (The Brain)

This layer uses an **Agentic Workflow** to convert unstructured data into financial intelligence.

#### The Router (Logic Gate)
- Supabase Edge Function
- Routes input to appropriate LLM based on type

#### Data Extraction Agent (Gemini 3 Flash)
- Performs high-speed Named Entity Recognition (NER)
- Extracts:
  - Amount
  - Vendor
  - Date

#### Reasoning Agent (Claude 3.5 / GPT-4o)
- Provides contextual understanding:
  - Detect subscriptions
  - Identify tax-deductible expenses
  - Classify transaction intent

---

### C. The Storage Layer (The Memory)

#### PostgreSQL (Supabase)
- Primary source of truth
- Stores:
  - Transactions
  - User profiles
  - Account balances

#### Redis / Cache (Optional)
- Caches frequent merchant lookups
- Reduces LLM API usage and cost

---

## 3. Data Flow Diagram

1. **Trigger**
   - SMS arrives → Android app intercepts

2. **Transport**
   - App calls Supabase Edge Function
   - Sends encrypted payload

3. **Intelligence**
   - Edge Function calls Gemini Flash
   - Returns structured JSON

4. **Validation**
   - Backend runs reconciliation script
   - Detects internal transfers

5. **Persistence**
   - Data stored in PostgreSQL

6. **Reflex**
   - PostgreSQL trigger notifies React client
   - Real-time UI update via WebSockets

---

## 4. Multi-Agent Orchestration

Fintrik uses a **Chained Agent Architecture** instead of a single prompt system.

- **Agent 1: The Parser**
  - Cleans and structures raw transaction data

- **Agent 2: The Auditor**
  - Compares transactions across accounts
  - Detects internal transfers

- **Agent 3: The Coach**
  - Runs periodically
  - Evaluates spending vs goals and budgets

---

## 5. Security Architecture

### End-to-End Encryption
- Data encrypted:
  - At rest → AES-256
  - In transit → TLS 1.3

### Identity Provider
- Supabase Auth (GoTrue)
- JWT-based session management

### PII Scrubbing
- Privacy filter between DB and LLM
- Masks sensitive data:
  - Example: `XXXX1234`

---

## 6. Scalability Strategy

### Serverless Execution
- Supabase Edge Functions auto-scale with traffic

### Database Optimization
- Indexing on:
  - `user_id`
  - `created_at`

### Performance Goal
- Ensure logarithmic query performance:
O(log n) for data retrieval

- Minimize LLM latency:
Target < 500ms for chat responses

---

## 7. Technology Rationale

### Why Supabase?
- **Integrated Auth**: Handles JWT and session management out-of-the-box
- **Edge Functions**: Serverless compute for real-time data processing
- **PostgreSQL**: ACID compliance ensures financial data integrity

### Why React Native?
- **Cross-Platform**: Single codebase for Android and iOS
- **Ecosystem**: Rich library support for background services
- **Performance**: Near-native performance for UI-heavy dashboards

### Why Gemini 3 Flash?
- **Cost-Effective**: Cheaper than GPT-4 for high-volume extraction
- **Speed**: Optimized for low-latency text processing
- **Accuracy**: State-of-the-art NER capabilities