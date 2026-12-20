import {
  Palette, Wand2, Search, Compass, TrendingUp, Route, Building2, ShoppingBag,
  Utensils, Target, LayoutDashboard, Bot, MessagesSquare, Sparkles, Cpu, Plug,
  Workflow, GitMerge, Network, Database, Headphones
} from "lucide-react";

const ICONS = {
  palette: Palette,
  wand: Wand2,
  search: Search,
  compass: Compass,
  "trending-up": TrendingUp,
  route: Route,
  building: Building2,
  "shopping-bag": ShoppingBag,
  utensils: Utensils,
  target: Target,
  "layout-dashboard": LayoutDashboard,
  bot: Bot,
  "messages-square": MessagesSquare,
  sparkles: Sparkles,
  cpu: Cpu,
  plug: Plug,
  workflow: Workflow,
  "git-merge": GitMerge,
  network: Network,
  database: Database,
  headphones: Headphones
};

export default function ServiceIcon({ name, className }) {
  const Icon = ICONS[name] || Sparkles;
  return <Icon className={className} />;
}