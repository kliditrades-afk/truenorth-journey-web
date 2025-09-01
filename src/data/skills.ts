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
  { name: "TradingView", icon: LineChart, description: "Advanced charting platform", link: "https://tradingview.com" },
  { name: "MT5 / TradeLocker / cTrader", icon: Activity, description: "Professional trading terminals", link: "/trading-platforms" },
  { name: "FXSSI", icon: Calculator, description: "Contrarian trading software", link: "https://fxssi.com/tools/current-ratio" },
  { name: "Forex Factory", icon: PieChart, description: "Market data & analytics", link: "https://forexfactory.com" },
  { name: "Trading Journal", icon: Shield, description: "Position sizing & protection", link: "https://tradeworkstation.com" },
  { name: "Backtesting", icon: Eye, description: "Real-time opportunity detection", link: "https://traderscasa.com" }
];