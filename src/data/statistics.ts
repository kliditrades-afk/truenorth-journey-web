export const systemExpectancy = {
  formula: "E = (win% x AvgWin) - (loss% x AvgLoss)",
  calculation: "(70% x 1000) - (30% x 1,000) = 400",
  result: 400
};

export const mentalCapitalStrain = {
  formula: "(1 - Win Rate) x Max Consecutive Losses x Risk per Trade / Average RR",
  calculation: "MCSI = (1 - 0.70) x 4x1 / 1 = 1.2",
  result: "1.2"
};

export const keyPerformanceIndicators = [
  { metric: "Profit Factor", value: "2.3", interpretation: "Strong- a little over $2 earned per $1 lost" },
  { metric: "Payoff Ratio", value: "1", interpretation: "Good- average win is 1x the loss" },
  { metric: "Expectancy", value: "400", interpretation: "Nice positive expectancy" },
  { metric: "Sharpe Ratio", value: "0.43", interpretation: "Low" },
  { metric: "Average holding time", value: "6", interpretation: "" },
  { metric: "MCSI Score", value: "1.2", interpretation: "quite manageable. Few drawdowns; good confidence-sustaining system." }
];

export const profitabilityStats = [
  { label: "Win Rate", value: "70%-win rate" },
  { label: "Max Losing Streak", value: "4-5 consecutive losses" },
  { label: "Worst Case Max Losing Streak", value: "8-10 consecutive losses" },
  { label: "Profit Factor", value: "2.3" },
  { label: "Average Holding Time", value: "6 mins" },
  { label: "Payoff Ratio", value: "average win/average loss 1000/1000 = 1" }
];

export const psychologyMetrics = [
  { label: "Average RR Target", value: "1RR" },
  { label: "Max average DD", value: "4-5 losses" },
  { label: "Longest Losing Streak", value: "8 consecutive losses" },
  { label: "Average trades per month", value: "an average of 20-40 trades a month" }
];

export const profitabilityDurabilityMetrics = {
  title: "Trading Efficiency Ratio",
  formula: "E = NET R/Max Potential R",
  description: "Measure how much of your possible edge you are actually capturing"
};

export const systemMechanicalAnalysis = {
  title: "The system can be adjusted to 1:1.5RR system when the markets are trending.",
  description: "With this we can expect returns month after month with considering the need for faultless execution."
};