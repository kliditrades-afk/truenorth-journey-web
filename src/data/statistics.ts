export const systemExpectancy = {
  formula: "E = (win% x AvgWin) - (loss% x AvgLoss)",
  calculation: "(51% x 3,100) - (49% x 1,000) = 1,091",
  result: 1091
};

export const keyPerformanceIndicators = [
  { metric: "Profit Factor", value: "3.25", interpretation: "Strong- a little over $3 earned per $1 lost" },
  { metric: "Payoff Ratio", value: "3.1", interpretation: "Excellent- average win is 3.15x the loss" },
  { metric: "Expectancy", value: "1091", interpretation: "Very High- depending on unit size ($ or R)" },
  { metric: "Sharpe Ratio", value: "0.43", interpretation: "Low" },
  { metric: "Average holding time", value: "1.25", interpretation: "" }
];

export const profitabilityStats = [
  { label: "Win Rate", value: "51%" },
  { label: "Max Losing Streak", value: "5-6 consecutive losses" },
  { label: "Worst Case Max Losing Streak", value: "10-12 consecutive losses" },
  { label: "Profit Factor", value: "3.25" },
  { label: "Payoff Ratio", value: "3.1:1" },
  { label: "Average Holding Time", value: "1.43 hrs" }
];

export const quarterlyStats = [
  {
    quarter: "Q1 2024",
    months: [
      { month: "JANUARY", trades: "3 trades| 1L | 2W", winRate: "66.6%" },
      { month: "FEBRUARY", trades: "10 trades| 5W| 5L", winRate: "50%" },
      { month: "MARCH", trades: "5 trades| 3W| 2L", winRate: "60%" }
    ],
    summary: "18 trades /9 wins / 9 losses 50%"
  },
  {
    quarter: "Q2 2024", 
    months: [
      { month: "APRIL", trades: "6 trades| 4W| 2L", winRate: "66.6%" },
      { month: "MAY", trades: "3 trades | 1 W| 2L", winRate: "33.3%" },
      { month: "JUNE", trades: "5 trades| 4W| 1L", winRate: "80%" }
    ],
    summary: "14 trades/ 9 wins/ 5 losses 64.2%"
  },
  {
    quarter: "Q3 2024",
    months: [
      { month: "JULY", trades: "2 trades| 1W| 1L", winRate: "50%" },
      { month: "AUGUST", trades: "6 trades| 6L", winRate: "0%" },
      { month: "SEPTEMBER", trades: "1 trades| 1W", winRate: "100%" }
    ],
    summary: "9 trades/ 2 wins/ 7 losses 22%"
  },
  {
    quarter: "Q4 2024",
    months: [
      { month: "OCTOBER", trades: "7 trades| 3W| 4L", winRate: "42.8%" },
      { month: "NOVEMBER", trades: "2 trades| 1W| 1L", winRate: "50%" },
      { month: "DECEMBER", trades: "4 trades| 2W| 2L", winRate: "50%" }
    ],
    summary: "13 trades/ 6 wins/ 7 losses 46%"
  }
];

export const psychologyMetrics = [
  { label: "Average RR Target", value: "3:1RR" },
  { label: "Max DD", value: "5-6 losses" },
  { label: "Longest Losing Streak", value: "4 consecutive losses twice in 8 months" },
  { label: "Average Time in Drawdown", value: "15 days (2 weeks) minimum" }
];

export const backtestComments = {
  "January 2025": [
    "6 trades taken on January 4 wins 2 losses",
    "Execute as soon as you get the signal",
    "PD-arrays are good for anticipating entry points for better execution",
    "Good RR which averaged 3.26R",
    "Win rate of 66%"
  ],
  "February 2025": [
    "7 trades taken 3 wins 4 losses",
    "Execution was good",
    "Good RR to allow healthy profits at the end of it all with an average RR of 3.35R",
    "The months winrate was 42%"
  ],
  "March 2025": [
    "6 trades taken 3 wins 3 losses",
    "Execution was good",
    "RR averaged at 3:1"
  ]
};