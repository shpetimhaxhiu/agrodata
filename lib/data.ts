import { Apple, Leaf, Sprout } from "lucide-react";

// Centralized mock data for the dashboard
export const chartData = [
  { name: "Jan", export: 50, import: 700, balance: -650 },
  { name: "Feb", export: 60, import: 650, balance: -590 },
  { name: "Mar", export: 70, import: 950, balance: -880 },
  { name: "Apr", export: 80, import: 1700, balance: -1620 },
  { name: "May", export: 90, import: 600, balance: -510 },
  { name: "Jun", export: 100, import: 450, balance: -350 },
  { name: "Jul", export: 110, import: 350, balance: -240 },
  { name: "Aug", export: 120, import: 250, balance: -130 },
  { name: "Sep", export: 130, import: 200, balance: -70 },
  { name: "Oct", export: 140, import: 600, balance: -460 },
  { name: "Nov", export: 150, import: 1200, balance: -1050 },
  { name: "Dec", export: 160, import: 700, balance: -540 },
];

export const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const activities = [
  {
    name: "Planting",
    icon: Sprout,
    season: [0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    category: "crops",
  },
  {
    name: "Fertilizing",
    icon: Leaf,
    season: [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
    category: "crops",
  },
  {
    name: "Harvesting",
    icon: Apple,
    season: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0],
    category: "crops",
  },
  {
    name: "Pruning",
    icon: Leaf,
    season: [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1],
    category: "crops",
  },
  {
    name: "Irrigation",
    icon: Sprout,
    season: [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    category: "crops",
  },
];

export const productionData = [
  { year: "2024", area: "0.00", production: "0.00", yield: "0.00" },
  { year: "2023", area: "2.50", production: "3.20", yield: "1.28" },
  { year: "2022", area: "5.00", production: "6.40", yield: "1.28" },
  { year: "2021", area: "4.20", production: "5.38", yield: "1.28" },
  { year: "2020", area: "3.75", production: "4.80", yield: "1.28" },
];

export const tradeData = [
  {
    year: "2024",
    exportQuantity: "0.00",
    exportValue: "0.00",
    importQuantity: "0.00",
    importValue: "0.00",
    balanceQuantity: "0.00",
    balanceValue: "0.00",
  },
  {
    year: "2023",
    exportQuantity: "0.00",
    exportValue: "0.00",
    importQuantity: "0.00",
    importValue: "0.00",
    balanceQuantity: "0.00",
    balanceValue: "0.00",
  },
  {
    year: "2022",
    exportQuantity: "1,630.29",
    exportValue: "2.98",
    importQuantity: "2,051,691.50",
    importValue: "1,821.52",
    balanceQuantity: "-2,050,061.30",
    balanceValue: "-1,818.53",
  },
  {
    year: "2021",
    exportQuantity: "9,196.00",
    exportValue: "21.04",
    importQuantity: "1,498,766.18",
    importValue: "3,018.02",
    balanceQuantity: "-1,489,570.18",
    balanceValue: "-2,996.98",
  },
  {
    year: "2020",
    exportQuantity: "5,173.00",
    exportValue: "11.78",
    importQuantity: "4,086,589.16",
    importValue: "3,713.15",
    balanceQuantity: "-4,081,416.16",
    balanceValue: "-3,701.37",
  },
];

export const bankData = [
  { bank: "BKT Bank", loans: 45, amount: "€2.5M", rate: "4.5%" },
  { bank: "PCB Bank", loans: 32, amount: "€1.8M", rate: "5.2%" },
  { bank: "TEB Bank", loans: 28, amount: "€1.2M", rate: "4.8%" },
  { bank: "ProCredit Bank", loans: 15, amount: "€800K", rate: "5.5%" },
];

export const subsidyData = [
  {
    program: "Crop Production Support",
    beneficiaries: 1250,
    amount: "€850K",
    status: "Active",
  },
  {
    program: "Livestock Development",
    beneficiaries: 890,
    amount: "€650K",
    status: "Active",
  },
  {
    program: "Organic Farming Initiative",
    beneficiaries: 340,
    amount: "€420K",
    status: "Pending",
  },
  {
    program: "Equipment Modernization",
    beneficiaries: 180,
    amount: "€1.2M",
    status: "Active",
  },
];

export const pieData = [
  { name: "Crops", value: 45, color: "hsl(var(--chart-1))" },
  { name: "Livestock", value: 30, color: "hsl(var(--chart-2))" },
  { name: "Dairy", value: 15, color: "hsl(var(--chart-3))" },
  { name: "Other", value: 10, color: "hsl(var(--chart-4))" },
];
