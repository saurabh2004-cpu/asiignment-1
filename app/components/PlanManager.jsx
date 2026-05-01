import React from 'react';
import { formatCurrency } from '../utils/financeUtils';

const PlanManager = ({ plans, onAddPlan, onRemovePlan }) => {
  const [newPlan, setNewPlan] = React.useState({ name: '', price: 0, customers: 0 });

  const handleAdd = () => {
    if (!newPlan.name) return;
    onAddPlan({ ...newPlan, id: Date.now() });
    setNewPlan({ name: '', price: 0, customers: 0 });
  };

  return (
    <div className="card plan-manager">
      <h3>Pricing Plans</h3>
      <div className="plan-form">
        <input
          type="text"
          placeholder="Plan Name"
          value={newPlan.name}
          onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={newPlan.price || ''}
          onChange={(e) => setNewPlan({ ...newPlan, price: parseFloat(e.target.value) || 0 })}
        />
        <input
          type="number"
          placeholder="Customers"
          value={newPlan.customers || ''}
          onChange={(e) => setNewPlan({ ...newPlan, customers: parseInt(e.target.value) || 0 })}
        />
        <button onClick={handleAdd} className="btn-primary">Add Plan</button>
      </div>

      <div className="plan-list">
        {plans.map(plan => (
          <div key={plan.id} className="plan-item">
            <div className="plan-info">
              <span className="plan-name">{plan.name}</span>
              <span className="plan-details">{formatCurrency(plan.price)} × {plan.customers} customers</span>
            </div>
            <div className="plan-revenue">
              {formatCurrency(plan.price * plan.customers)}
              <button onClick={() => onRemovePlan(plan.id)} className="btn-icon">×</button>
            </div>
          </div>
        ))}
        {plans.length === 0 && <p className="empty-state">No plans added.</p>}
      </div>
    </div>
  );
};

export default PlanManager;
