"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Download, Upload, FileText, Database } from "lucide-react"
import { motion } from "framer-motion"
import { productionData, tradeData, activities } from "@/lib/data"

interface ExportImportDialogProps {
  userRole: "admin" | "user"
}

export default function ExportImportDialog({ userRole }: ExportImportDialogProps) {
  const [exportType, setExportType] = useState("production")
  const [importFile, setImportFile] = useState<File | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)

  const handleExport = async () => {
    setIsExporting(true)

    // Simulate export delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    let data: any[] = []
    let filename = ""

    switch (exportType) {
      case "production":
        data = productionData
        filename = "kosovo_production_data.csv"
        break
      case "trade":
        data = tradeData
        filename = "kosovo_trade_data.csv"
        break
      case "seasonality":
        data = activities.map((activity) => ({
          name: activity.name,
          ...Object.fromEntries(activity.season.map((val, idx) => [`Month_${idx + 1}`, val])),
        }))
        filename = "kosovo_seasonality_data.csv"
        break
      default:
        setIsExporting(false)
        return
    }

    if (data.length === 0) {
      alert("No data to export for the selected type.")
      setIsExporting(false)
      return
    }

    const csvContent =
      "data:text/csv;charset=utf-8," +
      Object.keys(data[0]).join(",") +
      "\n" +
      data.map((row) => Object.values(row).join(",")).join("\n")

    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", filename)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setIsExporting(false)
    setIsOpen(false)
  }

  const handleImport = async () => {
    if (importFile) {
      setIsImporting(true)

      // Simulate import delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      alert(`Successfully imported ${importFile.name}. Data has been processed and integrated.`)
      setImportFile(null)
      setIsImporting(false)
      setIsOpen(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-all duration-200 bg-transparent"
        >
          <Download className="h-4 w-4 mr-2" />
          <span className="hidden sm:inline">Data Tools</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[95vw] max-w-lg p-0 overflow-hidden bg-white/95 backdrop-blur-xl border-0 shadow-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8">
          <DialogHeader className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
              <Database className="h-8 w-8 text-white" />
            </div>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Data Management
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              Export reports or import new data to the system
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-8">
            {/* Export Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-emerald-50 to-green-50 p-6 rounded-2xl border border-emerald-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                  <Download className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Export Data</h3>
              </div>
              <div className="space-y-4">
                <Select value={exportType} onValueChange={setExportType}>
                  <SelectTrigger className="w-full bg-white border-emerald-200">
                    <SelectValue placeholder="Select data type to export" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="production">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Production Data
                      </div>
                    </SelectItem>
                    <SelectItem value="trade">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Trade Data
                      </div>
                    </SelectItem>
                    <SelectItem value="seasonality">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Seasonality Data
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  onClick={handleExport}
                  disabled={isExporting}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {isExporting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                  ) : (
                    <Download className="h-4 w-4 mr-2" />
                  )}
                  {isExporting ? "Exporting..." : "Export as CSV"}
                </Button>
              </div>
            </motion.div>

            {/* Import Section (Admin Only) */}
            {userRole === "admin" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                    <Upload className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Import Data</h3>
                    <p className="text-sm text-gray-500">Admin access required</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <Input
                    type="file"
                    accept=".csv,.xlsx"
                    onChange={(e) => setImportFile(e.target.files?.[0] || null)}
                    className="bg-white border-blue-200 file:bg-blue-50 file:text-blue-700 file:border-0 file:rounded-lg file:px-4 file:py-2 file:mr-4"
                  />
                  <Button
                    onClick={handleImport}
                    disabled={!importFile || isImporting}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {isImporting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                      />
                    ) : (
                      <Upload className="h-4 w-4 mr-2" />
                    )}
                    {isImporting ? "Processing..." : "Import Data"}
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}
