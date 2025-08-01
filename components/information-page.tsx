import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, Clock, Github, Linkedin, Globe } from "lucide-react";

/**
 * Renders the Information and Support page.
 * @returns {JSX.Element} The information page component.
 */
export default function InformationPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
        Information & Support
      </h2>

      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">
            About AgroData - Kosovo Agricultural Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            <strong>AgroData</strong> - Kosovo Agricultural Dashboard is a
            comprehensive and intuitive platform designed to empower
            stakeholders with critical insights into Kosovo&apos;s agricultural
            sector. Our mission is to provide transparent, accessible, and
            actionable data to support informed decision-making, foster
            sustainable growth, and enhance the productivity of local farmers.
          </p>

          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            <div>
              <h3 className="font-semibold mb-3 text-base sm:text-lg text-gray-800">
                Key Features
              </h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
                <li>
                  <span className="font-medium">Production Monitoring:</span>{" "}
                  Track crop yields and livestock production across various
                  regions.
                </li>
                <li>
                  <span className="font-medium">Seasonality Calendar:</span>{" "}
                  Visualize optimal periods for planting, harvesting, and other
                  agricultural activities.
                </li>
                <li>
                  <span className="font-medium">Market Insights:</span> Analyze
                  import/export trends and trade balances for agricultural
                  products.
                </li>
                <li>
                  <span className="font-medium">Financial Overview:</span>{" "}
                  Monitor banking activities and government subsidy programs
                  supporting the sector.
                </li>
                <li>
                  <span className="font-medium">Data Management:</span> Secure
                  import and export capabilities for authorized users.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3 text-base sm:text-lg text-gray-800">
                Data Sources & Integrity
              </h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
                <li>
                  Ministry of Agriculture, Forestry and Rural Development
                  (MAFRD)
                </li>
                <li>Kosovo Agency of Statistics (KAS)</li>
                <li>Central Bank of the Republic of Kosovo (CBK)</li>
                <li>Regional Agricultural Directorates</li>
                <li>Customs of Kosovo</li>
                <li>International Trade Data (e.g., Eurostat, FAO)</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-3">
                All data is meticulously collected, validated, and updated to
                ensure accuracy and reliability.
              </p>
            </div>
          </div>

          <div className="border-t pt-6 mt-6">
            <h3 className="font-semibold mb-3 text-base sm:text-lg text-gray-800">
              Technical Information
            </h3>
            <div className="grid gap-3 text-sm text-gray-700">
              <div className="flex justify-between items-center">
                <span className="font-medium">Version:</span>
                <span className="text-gray-600">2.0.0 (Latest Stable)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">Last Major Update:</span>
                <span className="text-gray-600">December 2024</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">Data Refresh Cycle:</span>
                <span className="text-gray-600">Monthly</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">Geographic Coverage:</span>
                <span className="text-gray-600">
                  All 38 Municipalities of Kosovo (Updated monthly)
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">
            Developer & Author
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="space-y-2">
              <h4 className="font-semibold text-lg text-gray-800">
                Shpetim Haxhiu
              </h4>
              <p className="text-sm text-gray-600">
                Senior Software Developer & AI Solutions Architect
              </p>
              <p className="text-sm text-gray-600 flex items-center gap-1">
                📍 Prishtina, Kosovo
              </p>
              <p className="text-xs text-gray-500">
                19+ years of experience in building AI-powered SaaS platforms
                and enterprise systems
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/shpetimhaxhiu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/shpetimhaxhiu/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href="https://pito.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                <Globe className="h-4 w-4" />
                Website
              </a>
            </div>
          </div>
          <div className="border-t pt-4 mt-4">
            <div className="grid gap-2 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-500" />
                <span>
                  <a
                    href="mailto:shpetim.h@gmail.com"
                    className="text-blue-600 hover:underline"
                  >
                    shpetim.h@gmail.com
                  </a>
                  {" | "}
                  <a
                    href="mailto:hi@pito.dev"
                    className="text-blue-600 hover:underline"
                  >
                    hi@pito.dev
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-500" />
                <span>+383 49 299 348</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">
            Contact & Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            <div>
              <h4 className="font-medium mb-3 text-base text-gray-800">
                Technical Support
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span>
                    Email:{" "}
                    <a
                      href="mailto:support@agridash.gov.xk"
                      className="text-blue-600 hover:underline"
                    >
                      support@agridash.gov.xk
                    </a>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span>Phone: +383 38 200 000</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span>Hours: Mon-Fri, 08:00 - 16:00 CET</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3 text-base text-gray-800">
                Data Inquiries
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <span>
                    Email:{" "}
                    <a
                      href="mailto:data@agriculture.gov.xk"
                      className="text-blue-600 hover:underline"
                    >
                      data@agriculture.gov.xk
                    </a>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span>Phone: +383 38 200 001</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span>Hours: Mon-Fri, 09:00 - 15:00 CET</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
