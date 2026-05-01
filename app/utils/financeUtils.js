export const calculateARR = (mrr) => mrr * 12;

export const calculateMonthlyProfit = (revenue, margin) => (revenue * margin) / 100;

export const generateForecast = (startMRR, growthRate) => {
  const forecast = [];
  let currentMRR = startMRR;

  for (let i = 1; i <= 12; i++) {
    forecast.push({
      month: i,
      revenue: currentMRR,
    });
    currentMRR = currentMRR * (1 + growthRate / 100);
  }

  return forecast;
};

export const calculateRunway = (cash, profit) => {
  if (profit >= 0) return "Infinite";
  const monthlyLoss = Math.abs(profit);
  return (cash / monthlyLoss).toFixed(1);
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
};
