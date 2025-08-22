export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount);
};

export const calculateSavings = (currentPrice, newPrice) => {
  return Math.round((currentPrice - newPrice) * 100) / 100;
};

export const calculateTotalCost = (monthlyPrice, contractLength, upfrontCost) => {
  const months = contractLength === 'monthly' ? 12 : parseInt(contractLength);
  return (monthlyPrice * months) + upfrontCost;
};

export const formatPercentage = (value) => {
  return `${Math.round(value * 100)}%`;
};
