export const systemExpectancy = {
  formula: "E = (win% x AvgWin) - (loss% x AvgLoss)",
  calculation: "(70% x 2000) - (30% x 1,000) = 1100",
  result: 1100
};

export const mentalCapitalStrain = {
  formula: "(1 - Win Rate) x Max Consecutive Losses x Risk per Trade / Average RR",
  calculation: "MCSI = (1 - 0.70) x 6x1 / 2 = 0.9",
  result: "0.9"
};

export const keyPerformanceIndicators = [
  { metric: "Profit Factor", value: "2.2", interpretation: "Strong- a little over $2 earned per $1 lost" },
  { metric: "Payoff Ratio", value: "2", interpretation: "Excellent- average win is 2x the loss" },
  { metric: "Expectancy", value: "1100", interpretation: "High- depending on unit size ($ or R)" },
  { metric: "Sharpe Ratio", value: "0.89", interpretation: "Low" },
  { metric: "Average holding time", value: "3", interpretation: "" },
  { metric: "MCSI Score", value: "0.9", interpretation: "quite manageable. Few drawdowns; good confidence-sustaining system." }
];

export const profitabilityStats = [
  { label: "Win Rate", value: "70%-win rate" },
  { label: "Max Losing Streak", value: "5-6 consecutive losses" },
  { label: "Worst Case Max Losing Streak", value: "10-12 consecutive losses" },
  { label: "Profit Factor", value: "2.2" },
  { label: "Average Holding Time", value: "3hrs+" },
  { label: "Payoff Ratio", value: "average win/average loss 2000/1000 = 2" }
];

export const psychologyMetrics = [
  { label: "Average RR Target", value: "2RR" },
  { label: "Max average DD", value: "5-6 losses" },
  { label: "Longest Losing Streak", value: "4 consecutive losses twice in 8 months" },
  { label: "Average trades per month", value: "an average of 10-13 trades a month" }
];

export const profitabilityDurabilityMetrics = {
  title: "Trading Efficiency Ratio",
  formula: "E = NET R/Max Potential R",
  description: "Measure how much of your possible edge you are actually capturing"
};

export const systemMechanicalAnalysis = {
  title: "The system can be adjusted to 1:1.5RR system when the market volume is down which is typical of the summer market conditions(Q3)",
  description: "With this we can expect returns month after month with considering the need for faultless execution."
};