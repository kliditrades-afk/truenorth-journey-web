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
  { name: "TradingView", icon: LineChart, description: "Advanced charting platform", link: "https://tradingview.com", logo: "/lovable-uploads/f0a40337-12db-4dd6-ae47-d0c52d1bc84e.png" },
  { name: "MT5 / TradeLocker / cTrader", icon: Activity, description: "Professional trading terminals", link: "/trading-platforms", logo: "/lovable-uploads/8c63881d-f93d-4880-8c83-ba00c5382b3e.png" },
  { name: "FXSSI", icon: Calculator, description: "Contrarian trading software", link: "https://fxssi.com/tools/current-ratio", logo: "/lovable-uploads/ae2c4075-b6bd-4af4-96a4-db1f08aea63d.png" },
  { name: "Forex Factory", icon: PieChart, description: "Market data & analytics", link: "https://forexfactory.com", logo: "/lovable-uploads/2c8466ac-f2e8-4989-97ce-f2426a70b18b.png" },
  { name: "Trading Journal", icon: Shield, description: "What can be measured can be improved", link: "https://tradeworkstation.com", logo: "/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" },
  { name: "Backtesting", icon: Eye, description: "Testing, edge finding and collecting data", link: "https://www.traderscasa.com/?via=truenorthtradr", logo: "/lovable-uploads/57ea3ef2-6aa2-4427-81a7-53127b67da78.png" }
];