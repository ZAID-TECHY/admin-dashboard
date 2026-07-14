export const statsCards = [
  {
    title: "Compute Efficiency",
    value: "94.2%",
    change: "+6.8%",
    up: true,
    icon: "⚡",
    color: "mint",
    sub: "vs previous week",
  },
  {
    title: "Active Clusters",
    value: "1,412",
    change: "+11.4%",
    up: true,
    icon: "🌐",
    color: "emerald",
    sub: "vs previous week",
  },
  {
    title: "API Requests",
    value: "8.9M",
    change: "+14.2%",
    up: true,
    icon: "🚀",
    color: "teal",
    sub: "vs previous week",
  },
  {
    title: "Downtime Rate",
    value: "0.04%",
    change: "-1.1%",
    up: false,
    icon: "⚠️",
    color: "rose",
    sub: "vs previous week",
  },
];

export const revenueData = [
  { month: "Jan", revenue: 61000, orders: 1200 },
  { month: "Feb", revenue: 59000, orders: 1150 },
  { month: "Mar", revenue: 74000, orders: 1420 },
  { month: "Apr", revenue: 68000, orders: 1310 },
  { month: "May", revenue: 89000, orders: 1750 },
  { month: "Jun", revenue: 82000, orders: 1610 },
  { month: "Jul", revenue: 95000, orders: 1980 },
  { month: "Aug", revenue: 91000, orders: 1890 },
  { month: "Sep", revenue: 112000, orders: 2340 },
];

export const trafficData = [
  { name: "Cloud Instances", value: 52, color: "#10b981" }, // Mint/Green accent
  { name: "Serverless Functions", value: 23, color: "#34d399" },
  { name: "Edge Caching", value: 15, color: "#6b7280" },
  { name: "Database Nodes", value: 10, color: "#4b5563" },
];

export const recentOrders = [
  {
    id: "#OPT-901",
    customer: "Dawood Idris",
    product: "Enterprise Cluster",
    amount: "$1,499",
    status: "Completed",
    avatar: "DI",
  },
  {
    id: "#OPT-902",
    customer: "Esha Mansoor",
    product: "Node Scaler Pro",
    amount: "$450",
    status: "Pending",
    avatar: "EM",
  },
  {
    id: "#OPT-903",
    customer: "Raza Jamil",
    product: "Developer Sandbox",
    amount: "$75",
    status: "Completed",
    avatar: "RJ",
  },
  {
    id: "#OPT-904",
    customer: "Mariam Baig",
    product: "Node Scaler Pro",
    amount: "$450",
    status: "Cancelled",
    avatar: "MB",
  },
  {
    id: "#OPT-905",
    customer: "Hamza Farooq",
    product: "Developer Sandbox",
    amount: "$75",
    status: "Completed",
    avatar: "HF",
  },
  {
    id: "#OPT-906",
    customer: "Anya Siddiqui",
    product: "Enterprise Cluster",
    amount: "$1,499",
    status: "Pending",
    avatar: "AS",
  },
];

export const topProducts = [
  { name: "Enterprise Dedicated Cluster", sales: 412, revenue: "$617,588", pct: 95 },
  { name: "Node Scaler Pro", sales: 843, revenue: "$379,350", pct: 81 },
  { name: "Developer Sandbox Tier", sales: 1540, revenue: "$115,500", pct: 54 },
];

export const navItems = [
  { icon: "📉", label: "Overview", active: true },
  { icon: "🖥️", label: "Clusters", active: false },
  { icon: "💸", label: "Billing", active: false },
  { icon: "🧠", label: "AI Insights", active: false },
  { icon: "📦", label: "Deployments", active: false },
  { icon: "🚨", label: "Incidents", active: false },
  { icon: "🛡️", label: "Security", active: false },
];