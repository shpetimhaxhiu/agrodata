"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { productionData } from "@/lib/data";

/**
 * Renders the Production Levels section with regional analysis and statistics.
 * @returns {JSX.Element} The production levels component.
 */
export default function ProductionLevels() {
  const [selectedRegion, setSelectedRegion] = useState("all");

  return (
    <div className="space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
        Production Levels
      </h2>

      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">
            Regional Production Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label htmlFor="region-select" className="sr-only">
              Select Region
            </label>
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger id="region-select" className="w-full sm:w-[250px]">
                <SelectValue placeholder="Select region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="prishtina">Prishtina</SelectItem>
                <SelectItem value="prizren">Prizren</SelectItem>
                <SelectItem value="peja">Peja</SelectItem>
                <SelectItem value="gjilan">Gjilan</SelectItem>
                <SelectItem value="ferizaj">Ferizaj</SelectItem>
                <SelectItem value="gjakova">Gjakova</SelectItem>
                <SelectItem value="mitrovica">Mitrovica</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <h3 className="text-base sm:text-lg font-semibold mb-3 text-gray-700">
                Kosovo Agricultural Map
              </h3>
              <div className="relative w-full h-[250px] sm:h-[350px] bg-gray-100 rounded-lg border overflow-hidden flex items-center justify-center">
                <Image
                  src="/kosovo.svg"
                  alt="Kosovo Agricultural Map"
                  width={1000}
                  height={1000}
                  className={`object-cover w-full h-full ${
                    selectedRegion === "all" ? "opacity-100" : "opacity-50"
                  }`}
                />
                <p className="absolute bottom-2 right-2 text-xs text-gray-500 bg-white/70 px-2 py-1 rounded">
                  Highlighted:{" "}
                  {selectedRegion === "all"
                    ? "All Regions"
                    : selectedRegion.charAt(0).toUpperCase() +
                      selectedRegion.slice(1)}
                </p>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Visual representation of agricultural activity across Kosovo&apos;s
                regions.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-base sm:text-lg font-semibold mb-3 text-gray-700">
                Production Statistics
              </h3>
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader className="bg-gray-50">
                    <TableRow>
                      <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[60px]">
                        Year
                      </TableHead>
                      <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[80px]">
                        Area (ha)
                      </TableHead>
                      <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[100px]">
                        Production (tons)
                      </TableHead>
                      <TableHead className="text-xs sm:text-sm text-gray-600 min-w-[80px]">
                        Yield (t/ha)
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productionData.map((row) => (
                      <TableRow key={row.year} className="hover:bg-gray-50">
                        <TableCell className="text-xs sm:text-sm font-medium">
                          {row.year}
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm">
                          {row.area}
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm">
                          {row.production}
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm">
                          {row.yield}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Detailed annual production data for the selected region.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
