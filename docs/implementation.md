# Fintrik: Execution Roadmap

## Phase 1: UI/UX & High-Fidelity Mockups

### Objective
Build a fully interactive frontend that "feels" real using static data to validate the user flow.

### Setup
- Initialize React Native (Expo) project
- Initialize Next.js project

### Dashboard Skeleton
- Create:
  - "Net Worth" card
  - "Recent Transactions" list
  - "Monthly Burn Rate" gauge
- Use lucide-react icons for UI elements

### Mock Data Injection
Create a `mockData.ts` file containing:
- Sample UPI transactions (Zomato, Swiggy, Rent)
- Multiple accounts (HDFC Savings, SBI Credit Card)
- A sample goal (e.g., "New MacBook - 45% Complete")

### Interactive Dummy Buttons
- **"Analyze My Spend"**
  - Triggers fake loading spinner
  - Displays mock AI insight

- **"Sync Accounts"**
  - Shows mock progress bar for SMS scanning

- **"Add Goal"**
  - Opens modal
  - Saves data to local state (no DB yet)

---

## Phase 2: Database & Backend Architecture

### Objective
Move from local state to a persistent, secure cloud infrastructure.

### Supabase Initialization
- Set up Authentication (Email/OTP)
- Execute SQL schema:
  - Profiles
  - Accounts
  - Transactions
  - Goals

### Row Level Security (RLS)
- Write policies:
auth.uid() = user_id


### API Integration
- Replace `mockData.ts` with Supabase client calls:
```js
.from('transactions').select('*')

Storage Setup
Create statements bucket in Supabase
Used for future PDF uploads
Phase 3: Mobile Data Ingestion (The "Sensor" Layer)
Objective

Implement the core Fintrik hook—detecting real financial data from the device.

SMS Permission Handler
Request permissions:
READ_SMS
RECEIVE_SMS
Trigger on user login
Background BroadcastReceiver (Android)
Build SMS listener
Filter messages from bank headers:
-HDFCBK
-ICICIB
-KOTAKB
Extract:
SMS body
Sender ID
Initial Regex Parser
Extract:
Transaction Amount
Merchant / VPA
Based on standard Indian bank SMS formats
Phone Number Binding
Map incoming SMS data to:
user_id
Use phone number from Supabase Auth
Phase 4: Agentic Brain & Transaction Intelligence
Objective

Replace static regex with AI-driven reasoning.

The Parser Agent
Deploy Supabase Edge Function
Send:
Raw SMS text → Gemini 3 Flash
Task
Return structured JSON:
Amount
Category
Merchant
Reconciliation Logic
Detect internal transfers:
Debit from Account A
Credit to Account B
Within 60-second window

Mark:

is_transfer = true
Category Learning
Allow users to correct transaction category
Store preferences
Improve future categorization
Phase 5: Predictive Coaching & Feature Expansion
Objective

Move from "Tracking" to "Advising."

The Coach Agent
Run daily CRON job (Supabase Edge Function)
Analyze:
Spending vs monthly_budget
Insight Generation
Populate ai_insights table
Example:
"Your subscription for Netflix increased by ₹50 this month"
Goal Automation
Link categories to goals
Example:
"Investment" → "Long-term Wealth"
Auto-increment:
current_amount
PDF Statement Backfilling
Enable "Upload PDF" feature
Process historical data (last 6 months)
Phase 6: Production Hardening & Pitch Prep
Objective

Final polish for hackathon demo.

Encryption
Implement field-level encryption
Protect sensitive balance data
Demo Mode Toggle
Add "Presentation Mode"
Preloads app with demo data
Useful if live SMS fails during pitch
Performance Optimization
Add PostgreSQL indexes:
user_id
created_at
Ensures fast chart rendering