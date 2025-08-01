import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Building2, DollarSign, Activity, TrendingUp } from "lucide-react"
import { bankData } from "@/lib/data"

/**
 * Renders the Banking Activities section with key metrics and a table of bank data.
 * @returns {JSX.Element} The banking activities component.
 */
export default function BankingActivities() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Banking Activities</h2>

      {/* Key Metrics Cards */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Total Loans</CardTitle>
            <Building2 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">120</div>
            <p className="text-xs text-muted-foreground mt-1">Active agricultural loans</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Total Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">€6.3M</div>
            <p className="text-xs text-muted-foreground mt-1">Disbursed this year</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Avg Interest Rate</CardTitle>
            <Activity className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">5.0%</div>
            <p className="text-xs text-muted-foreground mt-1">Weighted average</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Default Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">2.1%</div>
            <p className="text-xs text-muted-foreground mt-1">Below industry avg</p>
          </CardContent>
        </Card>
      </div>

      {/* Banking Activities Table */}
      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">Banking Activities by Institution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">Bank</TableHead>
                  <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">Active Loans</TableHead>
                  <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">Total Amount</TableHead>
                  <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">Interest Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bankData.map((bank) => (
                  <TableRow key={bank.bank} className="hover:bg-gray-50">
                    <TableCell className="text-xs sm:text-sm font-medium">{bank.bank}</TableCell>
                    <TableCell className="text-xs sm:text-sm">{bank.loans}</TableCell>
                    <TableCell className="text-xs sm:text-sm">{bank.amount}</TableCell>
                    <TableCell className="text-xs sm:text-sm">{bank.rate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Overview of agricultural loan portfolios across various banking institutions.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
