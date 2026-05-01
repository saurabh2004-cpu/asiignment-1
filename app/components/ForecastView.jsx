import React from 'react';
import { formatCurrency, generateForecast } from '../utils/financeUtils';

const ForecastView = ({ mrr, growthRate, profitMargin, cashBalance }) => {
  const forecast = generateForecast(mrr, growthRate);

  return (
    <div className="card forecast-view">
      <h3>12-Month Revenue Forecast</h3>
      <div className="forecast-scroll">
        <table className="forecast-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Projected Revenue</th>
              <th>Growth</th>
            </tr>
          </thead>
          <tbody>
            {forecast.map((data) => (
              <tr key={data.month}>
                <td>Month {data.month}</td>
                <td>{formatCurrency(data.revenue)}</td>
                <td className="growth-text">
                  {data.month > 1 ? `+${growthRate}%` : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ForecastView;
