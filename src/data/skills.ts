import { 
  BarChart3, 
  Shield,
  Brain,
  LineChart,
  Activity,
  Calculator,
  PieChart,
  Eye
} from "lucide-react";

export const skillCategories = [
  {
    title: "Technical Analysis",
    icon: BarChart3,
  },
  {
    title: "Risk Management",
    icon: Shield,
  },
  {
    title: "Trading Psychology",
    icon: Brain,
  }
];

export const tradingTools = [
  { name: "TradingView", icon: LineChart, description: "Advanced charting platform" },
  { name: "MT5 / TradeLocker / cTrader", icon: Activity, description: "Professional trading terminals" },
  { name: "FXSSI", icon: Calculator, description: "Contrarian trading software" },
  { name: "Bloomberg Terminal", icon: PieChart, description: "Market data & analytics" },
  { name: "Risk Management", icon: Shield, description: "Position sizing & protection" },
  { name: "Market Scanner", icon: Eye, description: "Real-time opportunity detection" }
];