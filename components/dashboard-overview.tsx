"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  Line,
  Pie,
  PieChart,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Cell,
} from "recharts";
import {
  Sprout,
  Map,
  TrendingUp,
  BarChartIcon,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { pieData, chartData } from "@/lib/data";

const productionChartConfig = {
  value: { label: "Production Share" },
  crops: { label: "Crops", color: "hsl(var(--chart-1))" },
  livestock: { label: "Livestock", color: "hsl(var(--chart-2))" },
  dairy: { label: "Dairy", color: "hsl(var(--chart-3))" },
  other: { label: "Other", color: "hsl(var(--chart-4))" },
};

const tradeChartConfig = {
  export: { label: "Export", color: "hsl(var(--chart-1))" },
  import: { label: "Import", color: "hsl(var(--chart-2))" },
};

export default function DashboardOverview() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header Section */}
      {/* <motion.div variants={itemVariants} className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2">
          Agricultural Intelligence Hub
        </h2>
        <p className="text-gray-600 text-base max-w-2xl mx-auto">
          Real-time insights and analytics for Kosovo&apos;s agricultural sector,
          empowering data-driven decisions.
        </p>
      </motion.div> */}

      {/* Key Metrics Cards */}
      <motion.div
        variants={containerVariants}
        className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={itemVariants}>
          <Card className="relative overflow-hidden bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200/50 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/5"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-emerald-800">
                Total Production
              </CardTitle>
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Sprout className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-emerald-900 mb-2">
                19.78 tons
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                <p className="text-sm text-emerald-700 font-medium">
                  +12% from last year
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200/50 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-blue-800">
                Active Regions
              </CardTitle>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Map className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-900 mb-2">7</div>
              <p className="text-sm text-blue-700 font-medium">Across Kosovo</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="relative overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200/50 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-purple-800">
                Export Value
              </CardTitle>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-900 mb-2">
                €35.8K
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpRight className="h-4 w-4 text-purple-600" />
                <p className="text-sm text-purple-700 font-medium">
                  +8% from last year
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="relative overflow-hidden bg-gradient-to-br from-orange-50 to-red-50 border-orange-200/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 group">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5"></div>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-semibold text-orange-800">
                Trade Balance
              </CardTitle>
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <BarChartIcon className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-900 mb-2">
                -€8.5M
              </div>
              <div className="flex items-center gap-2">
                <ArrowDownRight className="h-4 w-4 text-orange-600" />
                <p className="text-sm text-orange-700 font-medium">
                  Import deficit
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Summary Charts */}
      <motion.div
        variants={containerVariants}
        className="grid gap-8 grid-cols-1 lg:grid-cols-2"
      >
        <motion.div variants={itemVariants}>
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500">
            <CardHeader className="pb-6">
              <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Production Distribution
              </CardTitle>
              <p className="text-gray-500 text-sm">
                Breakdown by agricultural category
              </p>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={productionChartConfig}
                className="min-h-[300px] w-full"
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={70}
                    outerRadius={120}
                    strokeWidth={3}
                    stroke="white"
                    fill="var(--color-value)"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartLegend
                    content={<ChartLegendContent nameKey="name" />}
                  />
                </PieChart>
              </ChartContainer>
              <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-emerald-50 rounded-xl">
                <p className="text-sm text-gray-600 text-center font-medium">
                  Crops lead production with 45% share, followed by livestock at
                  30%
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500">
            <CardHeader className="pb-6">
              <CardTitle className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Trade Trends
              </CardTitle>
              <p className="text-gray-500 text-sm">
                Monthly export and import analysis
              </p>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={tradeChartConfig}
                className="min-h-[300px] w-full"
              >
                <LineChart data={chartData.slice(0, 6)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => value.slice(0, 3)}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fontSize: 12 }}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line
                    dataKey="export"
                    type="monotone"
                    stroke="var(--color-export)"
                    strokeWidth={3}
                    dot={{ fill: "var(--color-export)", strokeWidth: 2, r: 6 }}
                    activeDot={{
                      r: 8,
                      stroke: "var(--color-export)",
                      strokeWidth: 2,
                    }}
                  />
                  <Line
                    dataKey="import"
                    type="monotone"
                    stroke="var(--color-import)"
                    strokeWidth={3}
                    dot={{ fill: "var(--color-import)", strokeWidth: 2, r: 6 }}
                    activeDot={{
                      r: 8,
                      stroke: "var(--color-import)",
                      strokeWidth: 2,
                    }}
                  />
                </LineChart>
              </ChartContainer>
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                <p className="text-sm text-gray-600 text-center font-medium">
                  Import volumes consistently exceed exports, indicating growth
                  opportunities
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );  
}
