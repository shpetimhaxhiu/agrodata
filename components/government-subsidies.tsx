import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Package, Users, DollarSign, Activity } from "lucide-react"
import { subsidyData } from "@/lib/data"

/**
 * Renders the Government Subsidies section with key metrics and a table of subsidy programs.
 * @returns {JSX.Element} The government subsidies component.
 */
export default function GovernmentSubsidies() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Government Subsidies</h2>

      {/* Key Metrics Cards */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Total Programs</CardTitle>
            <Package className="h-4 w-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">4</div>
            <p className="text-xs text-muted-foreground mt-1">Active subsidy programs</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Total Beneficiaries</CardTitle>
            <Users className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">2,660</div>
            <p className="text-xs text-muted-foreground mt-1">Farmers supported</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Total Budget</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">€3.12M</div>
            <p className="text-xs text-muted-foreground mt-1">Allocated funds</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Utilization Rate</CardTitle>
            <Activity className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">87%</div>
            <p className="text-xs text-muted-foreground mt-1">Budget utilized</p>
          </CardContent>
        </Card>
      </div>

      {/* Subsidy Programs Table */}
      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">Government Subsidy Programs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[150px]">Program</TableHead>
                  <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">Beneficiaries</TableHead>
                  <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">Amount</TableHead>
                  <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[80px]">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subsidyData.map((program) => (
                  <TableRow key={program.program} className="hover:bg-gray-50">
                    <TableCell className="text-xs sm:text-sm font-medium">{program.program}</TableCell>
                    <TableCell className="text-xs sm:text-sm">{program.beneficiaries}</TableCell>
                    <TableCell className="text-xs sm:text-sm">{program.amount}</TableCell>
                    <TableCell>
                      <Badge variant={program.status === "Active" ? "default" : "secondary"} className="text-xs">
                        {program.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Detailed list of active and pending government subsidy programs for farmers.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
