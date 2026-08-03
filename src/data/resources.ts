import { Waypoints, Activity, Sigma, Hexagon, Monitor, Cpu, TrendingUp, Layers } from "lucide-react";
import openmarketLogo from "@/assets/openmarket.jpeg.asset.json";

export type ResourceItem = {
  name: string;
  description: string;
  link: string;
  logo?: string;
  icon?: typeof Waypoints;
};

export const executionPlatforms: ResourceItem[] = [
  {
    name: "TradingView",
    description: "Primary charting, backtest markup and alert engine.",
    link: "https://tradingview.com",
    logo: "/lovable-uploads/f0a40337-12db-4dd6-ae47-d0c52d1bc84e.png",
    icon: Waypoints,
  },
  {
    name: "MetaTrader 5",
    description: "Execution terminal used by most prop firms. Expert Advisors supported.",
    link: "https://www.metatrader5.com",
    logo: "/lovable-uploads/mt5-logo.jpeg",
    icon: Monitor,
  },
  {
    name: "TradeLocker",
    description: "Cloud execution terminal — fast onboarding, multi-device sync.",
    link: "https://tradelocker.com",
    logo: "/lovable-uploads/tradelocker-logo.jpeg",
    icon: Cpu,
  },
  {
    name: "cTrader",
    description: "ECN terminal with Level II depth and transparent pricing.",
    link: "https://ctrader.com",
    logo: "/lovable-uploads/ctrader-logo.jpeg",
    icon: Activity,
  },
];

export const newsPlatforms: ResourceItem[] = [
  {
    name: "Signal8",
    description: "Market data, news feed and economic calendar analytics.",
    link: "https://signal8.ai",
    logo: "/lovable-uploads/signal8.jpeg",
    icon: Hexagon,
  },
  {
    name: "FXSSI",
    description: "Retail sentiment ratios for contrarian bias confirmation.",
    link: "https://fxssi.com/tools/current-ratio",
    logo: "/lovable-uploads/ae2c4075-b6bd-4af4-96a4-db1f08aea63d.png",
    icon: Sigma,
  },
];

export const optionsFlowPlatforms: ResourceItem[] = [

export const orderFlowPlatforms: ResourceItem[] = [
  {
    name: "OpenMarket",
    description: "Order flow terminal — Level 2 depth, footprint and liquidity tracking. Referral code: EbwJGy7g31",
    link: "https://openmarket.xyz",
    logo: openmarketLogo.url,
    icon: Layers,
  },
];

export const optionsFlowPlatformsList: ResourceItem[] = [
  {
    name: "InsiderFinance",
    description: "Options flow, dark pool prints and institutional order tracking.",
    link: "https://www.insiderfinance.io/go/TNT",
    logo: "/lovable-uploads/insiderfinance.png",
    icon: TrendingUp,
  },
];

export const optionsFlowPlatforms = optionsFlowPlatformsList;
