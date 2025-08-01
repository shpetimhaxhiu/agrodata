"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from "recharts"
import { chartData, tradeData } from "@/lib/data"

interface MarketActivityProps {
  userRole: "admin" | "user"
}

// Define chart configurations for shadcn/ui charts
const marketChartConfig = {
  export: {
    label: "Export (€)",
    color: "hsl(var(--chart-1))",
  },
  import: {
    label: "Import (€)",
    color: "hsl(var(--chart-2))",
  },
  balance: {
    label: "Balance (€)",
    color: "hsl(var(--chart-3))",
  },
}

/**
 * Renders the Market Activity section with export/import analysis and trade statistics.
 * @param {MarketActivityProps} props - The component props.
 * @returns {JSX.Element} The market activity component.
 */
export default function MarketActivity({ userRole }: MarketActivityProps) {
  const [selectedProduct, setSelectedProduct] = useState("fasule")

  return (
    <div className="space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Market Activity</h2>

      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">Export and Import Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label htmlFor="product-select" className="sr-only">
              Select Product
            </label>
            <Select value={selectedProduct} onValueChange={setSelectedProduct}>
              <SelectTrigger id="product-select" className="w-full sm:w-[250px]">
                <SelectValue placeholder="Select product" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fasule">Fasule (Beans)</SelectItem>
                <SelectItem value="grure">Grure (Wheat)</SelectItem>
                <SelectItem value="perime">Perime (Vegetables)</SelectItem>
                <SelectItem value="molla">Molla (Apples)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <ChartContainer config={marketChartConfig} className="min-h-[300px] w-full">
            <BarChart data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="export" fill="var(--color-export)" radius={4} />
              <Bar dataKey="import" fill="var(--color-import)" radius={4} />
              <Bar dataKey="balance" fill="var(--color-balance)" radius={4} />
            </BarChart>
          </ChartContainer>
          <p className="text-sm text-muted-foreground mt-3 text-center">
            Monthly export, import, and trade balance for{" "}
            {selectedProduct.charAt(0).toUpperCase() + selectedProduct.slice(1)}.
          </p>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">Detailed Trade Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[250px] sm:h-[300px] rounded-md border">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[60px]">Year</TableHead>
                    <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[80px]">Export Qty</TableHead>
                    <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">Export Value (€)</TableHead>
                    <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[80px]">Import Qty</TableHead>
                    <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">Import Value (€)</TableHead>
                    <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[80px]">Balance Qty</TableHead>
                    <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">Balance Value (€)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tradeData.map((row) => (
                    <TableRow key={row.year} className="hover:bg-gray-50">
                      <TableCell className="text-xs sm:text-sm font-medium">{row.year}</TableCell>
                      <TableCell className="text-xs sm:text-sm">{row.exportQuantity}</TableCell>
                      <TableCell className="text-xs sm:text-sm">{row.exportValue}</TableCell>
                      <TableCell className="text-xs sm:text-sm">{row.importQuantity}</TableCell>
                      <TableCell className="text-xs sm:text-sm">{row.importValue}</TableCell>
                      <TableCell
                        className={`text-xs sm:text-sm ${
                          Number.parseFloat(row.balanceQuantity.replace(/,/g, "")) < 0
                            ? "text-red-600"
                            : "text-green-600"
                        }`}
                      >
                        {row.balanceQuantity}
                      </TableCell>
                      <TableCell
                        className={`text-xs sm:text-sm ${
                          Number.parseFloat(row.balanceValue.replace(/,/g, "")) < 0 ? "text-red-600" : "text-green-600"
                        }`}
                      >
                        {row.balanceValue}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </ScrollArea>
          <p className="text-sm text-muted-foreground mt-3">
            Annual trade balance details, highlighting export and import volumes and values.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
