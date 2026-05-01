"use client";

import React, { useState, useMemo } from 'react';
import { tasks, initialEvents, allFiles } from './data/mockData';
import InsightsPanel from './components/InsightsPanel';
import TaskList from './components/TaskList';
import ActivityTable from './components/ActivityTable';
import PlanManager from './components/PlanManager';
import ForecastView from './components/ForecastView';
import { calculateARR, calculateMonthlyProfit, calculateRunway, formatCurrency } from './utils/financeUtils';

export default function Home() {
  // --- Editor State ---
  const [activeFile, setActiveFile] = useState(allFiles[0]);
  const [events, setEvents] = useState(initialEvents);

  const simulateEdit = () => {
    const newEvent = {
      file: activeFile,
      timestamp: Date.now(),
      linesAdded: Math.floor(Math.random() * 50) + 1,
      linesRemoved: Math.floor(Math.random() * 20),
    };
    setEvents(prev => [newEvent, ...prev]);
  };

  // --- Finance State ---
  const [financeData, setFinanceData] = useState({
    mrr: 10000,
    growthRate: 15,
    profitMargin: 20,
    cashBalance: 50000
  });


  const [plans, setPlans] = useState([
    { id: 1, name: 'Basic', price: 29, customers: 100 },
    { id: 2, name: 'Pro', price: 99, customers: 50 }
  ]);

  // Derived Finance Values
  const planRevenue = useMemo(() =>
    plans.reduce((sum, p) => sum + (p.price * p.customers), 0)
    , [plans]);

  const arr = calculateARR(financeData.mrr);
  const monthlyProfit = calculateMonthlyProfit(financeData.mrr, financeData.profitMargin);
  const runway = calculateRunway(financeData.cashBalance, monthlyProfit);
  const revenueMismatch = planRevenue !== financeData.mrr;



  return (
    <main className="container">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Insights & Planning</h1>
        <p style={{ color: 'var(--text-dim)' }}>Simulated Editor Activity and Financial Forecasting</p>
      </header>

      {/* --- Section 1: Editor Insights --- */}
      <section style={{ marginBottom: '5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>1. Editor Insights Tracking</h2>
          <div className="controls">
            <select value={activeFile} onChange={(e) => setActiveFile(e.target.value)}>
              {allFiles.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
            <button className="btn-primary" onClick={simulateEdit}>Simulate Edit</button>
          </div>
        </div>

        <div className="main-grid">
          <div className="left-col">

            {/* showing the tasks indights */}
            <InsightsPanel activeFile={activeFile} tasks={tasks} events={events} />

            {/* showing the tasks list */}
            <TaskList tasks={tasks} activeFile={activeFile} />
          </div>

          <div className="right-col">
            {/* showing the activity table */}
            <ActivityTable events={events} tasks={tasks} />
          </div>
        </div>
      </section>

      {/* --- Section 2: Financial Planning --- */}
      <section>
        <div style={{ marginBottom: '1.5rem' }}>
          <h2>2. Financial Planning Module</h2>
        </div>

        <div className="card">
          <div className="insight-grid">
            <div className="insight-item">
              <label>Monthly Revenue (MRR)</label>
              <input
                type="number"
                value={financeData.mrr}
                onChange={(e) => setFinanceData({ ...financeData, mrr: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="insight-item">
              <label>Growth Rate (%)</label>
              <input
                type="number"
                value={financeData.growthRate}
                onChange={(e) => setFinanceData({ ...financeData, growthRate: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="insight-item">
              <label>Profit Margin (%)</label>
              <input
                type="number"
                value={financeData.profitMargin}
                onChange={(e) => setFinanceData({ ...financeData, profitMargin: parseFloat(e.target.value) || 0 })}
              />
            </div>
            <div className="insight-item">
              <label>Cash Balance</label>
              <input
                type="number"
                value={financeData.cashBalance}
                onChange={(e) => setFinanceData({ ...financeData, cashBalance: parseFloat(e.target.value) || 0 })}
              />
            </div>
          </div>
        </div>

        <div className="finance-header-grid">
          <div className="metric-card">
            <label style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>ARR</label>
            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{formatCurrency(arr)}</div>
          </div>
          <div className="metric-card">
            <label style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Monthly Profit</label>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: monthlyProfit >= 0 ? 'var(--success)' : 'var(--error)' }}>
              {formatCurrency(monthlyProfit)}
            </div>
          </div>
          <div className="metric-card">
            <label style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Runway</label>
            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>
              {runway === "Infinite" ? "Infinite" : `${runway} Months`}
            </div>
          </div>
        </div>

        {revenueMismatch && (
          <div className="mismatch-banner">
            <div>
              <strong>Revenue Mismatch Detected:</strong> Plan revenue ({formatCurrency(planRevenue)}) does not match MRR ({formatCurrency(financeData.mrr)}).
            </div>
            <button className="btn-primary" style={{ padding: '0.2rem 0.6rem', fontSize: '0.8rem' }} onClick={() => setFinanceData({ ...financeData, mrr: planRevenue })}>
              Sync MRR to Plans
            </button>
          </div>
        )}

        <div className="main-grid">
          <PlanManager
            plans={plans}
            onAddPlan={(p: any) => setPlans([...plans, p])}
            onRemovePlan={(id: any) => setPlans(plans.filter(p => p.id !== id))}
          />

          <ForecastView
            mrr={financeData.mrr}
            growthRate={financeData.growthRate}
            profitMargin={financeData.profitMargin}
            cashBalance={financeData.cashBalance}
          />
        </div>
      </section>
    </main>
  );
}