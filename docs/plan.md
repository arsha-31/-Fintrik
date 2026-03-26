# Fintrik: Agentic Wealth Orchestration

## 1. Project Overview

**App Name:** Fintrik  
**Tagline:** Smart Wealth, Smarter Moves.

### Problem Statement
Modern users juggle multiple bank accounts, UPI apps, and credit cards, making "Net Worth" a guessing game. Fintrik is an AI-native assistant that moves beyond manual tracking by using agentic workflows to sense, categorize, and optimize wealth in real-time.

---

## 2. The "Fintrik" Tech Stack

### Mobile Framework
- React Native (Expo)  
- Essential for Android SMS BroadcastReceiver

### Frontend Dashboard
- Next.js  
- Tremor (for high-end financial charts)

### Backend & Infrastructure
- Supabase

#### Database
- PostgreSQL (Relational, ACID compliant)

#### Authentication
- Magic Link / Google Login

#### Serverless
- Supabase Edge Functions (Deno-based)

#### Storage
- S3-compatible buckets (Bank Statement PDFs)

### AI Engine: Multi-LLM Tiering

- **Extraction:** Gemini 3 Flash  
  - High-speed parsing of SMS/PDF

- **Reasoning:** GPT-4o / Claude 3.5 Sonnet  
  - Complex financial insights

- **Chat:** Llama 3 via Groq  
  - Sub-second UI responses

---

## 3. Database Schema (PostgreSQL)

### Profiles Table
- `id` (uuid, PK)  
- `full_name` (text)  
- `monthly_budget` (numeric)  
- `risk_profile` (enum)  
- `currency` (text, default 'INR')

### Accounts Table
- `id` (uuid, PK)  
- `user_id` (uuid, FK)  
- `account_name` (text)  
- `type` (enum: savings, credit_card, investment)  
- `current_balance` (numeric)

### Transactions Table
- `id` (uuid, PK)  
- `user_id` (uuid, FK)  
- `account_id` (uuid, FK)  
- `amount` (numeric)  
- `category` (text)  
- `merchant` (text)  
- `is_transfer` (boolean)  
- `raw_text` (text)  
- `created_at` (timestamptz)

### Goals Table
- `id` (uuid, PK)  
- `user_id` (uuid, FK)  
- `goal_name` (text)  
- `target_amount` (numeric)  
- `current_amount` (numeric)  
- `status` (enum: active, completed, archived)  
- `deleted_at` (timestamptz)

---

## 4. Feature Roadmap

### Phase 1: The "Senses" (Data Ingestion)

- **UPI/SMS Listener**
  - Background Android service
  - Detects transaction alerts from bank headers (e.g., AD-FINTRI)

- **Statement OCR**
  - Upload PDF bank statements
  - Supabase Edge Function extracts + structures data using LLM

- **Account Aggregation**
  - Unified financial view across all accounts and cards

---

### Phase 2: The "Brain" (Agentic Logic)

- **The Auditor Agent**
  - Detects self-transfers between user accounts
  - Prevents inflated expense statistics

- **The Budget Enforcer**
  - Monitors spending velocity in real-time
  - Sends nudges when category budgets are exceeded early

- **The Debt Optimizer**
  - Identifies high-interest credit card debt
  - Suggests repayment strategies:
    - Snowball Method
    - Avalanche Method

---

### Phase 3: The "UX" (Visualization)

- **Burn Rate Gauge**
  - Speedometer-style UI
  - Shows how fast income is being spent

- **Net Worth Trend**
  - Line chart:
    - Assets (Savings)
    - Minus Liabilities (Credit Cards)

---

## 5. Security & Trust (The Fintrik Shield)

- **Zero-Knowledge Parsing**
  - PII (names, account numbers) scrubbed locally
  - Only anonymized data sent to LLMs

- **Row Level Security (RLS)**
  - Strict database-level user isolation

- **Deterministic Math**
  - AI used only for interpretation
  - SQL used for all calculations (100% accuracy)

---

## 6. Competitive Edge (Hackathon Advantage)

- **Heterogeneous Multi-Agent System**
  - Different LLMs optimized for cost, speed, and accuracy

- **Soft-Delete Pattern**
  - Financial history preserved even after deletion

- **Proactive Interaction**
  - Moves from:
    - "Here’s what you spent"
  - To:
    - "Here’s what you should do next"

---