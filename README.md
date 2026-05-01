# 🚀 InsightFlow & Finance  
*A dual-purpose dashboard for managing developer activity insights and financial planning in real-world scenarios.*

---

## 🧠 Overview

This project is built around a simple idea: **real-world data is messy, and systems should be designed to handle that gracefully.**

In practice:
- A single file can belong to multiple tasks  
- Revenue goals may not align with actual pricing models  

Instead of forcing rigid assumptions, this system **surfaces inconsistencies** and provides **clear ways to resolve them**, helping users make better decisions.

---

## 🔍 Features & Architecture

### 1. Insights Engine (Editor Tracking)

Simulates how modern IDEs track developer activity and task association.

- **InsightsPanel.jsx**  
  Acts as the central controller. Uses a **1-second debounce** to filter out noise from rapid file switching and capture meaningful activity.

- **taskUtils.js**  
  Handles task matching logic. Always returns **arrays**, allowing the system to support multiple task associations without breaking the UI.

- **ActivityTable.jsx**  
  Displays a history of activity, mapping edits to tasks for better visibility into productivity and work patterns.

---

### 2. Financial Planner (Forecasting)

Focuses on evaluating business sustainability and growth.

- **PlanManager.jsx**  
  Supports **tier-based revenue modeling** instead of a single MRR input, making projections more realistic.

- **ForecastView.jsx**  
  Generates a **12-month revenue forecast** using compound growth, helping visualize long-term impact.

- **financeUtils.js**  
  Calculates key metrics like ARR, profit, and runway.  
  If the business is profitable, runway is displayed as **“Infinite”**, indicating sustainability.

---

## 💡 Key Design Decisions

### Handling Ambiguity

- **Multiple Task Matches**  
  When a file maps to multiple tasks, the system shows a **“Multiple Tasks Found”** indicator instead of making assumptions.

- **Revenue Mismatch Detection**  
  If manual MRR differs from pricing-based calculations, a warning is shown with a **guided sync option** to resolve the mismatch.

---

## 🛠 Tech Stack

- **Next.js** – Frontend framework for fast, responsive UI  
- **Vanilla CSS** – Custom styling with modern UI patterns (dark mode, smooth transitions)  
- **Modular Utility Architecture** – Business logic separated into reusable utility files for scalability and maintainability  

---

## 🚀 Getting Started

```bashxs
# Navigate to app directory
cd app

# Install dependencies
npm install

# Start development server
npm run dev