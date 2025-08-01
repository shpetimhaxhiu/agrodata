import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { activities, months } from "@/lib/data";

/**
 * Renders the Agricultural Seasonality Calendar.
 * @returns {JSX.Element} The seasonality calendar component.
 */
export default function SeasonalityCalendar() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
        Seasonality Calendar
      </h2>

      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">
            Agricultural Seasonality Calendar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px] sm:h-[500px] w-full rounded-md border p-2">
            <div className="w-full min-w-[600px] sm:min-w-[800px]">
              {/* Header Row for Months */}
              <div className="grid grid-cols-[120px_repeat(12,1fr)] sm:grid-cols-[200px_repeat(12,1fr)] gap-1 font-semibold text-gray-700 bg-gray-50 sticky top-0 z-10 py-2 rounded-t-md">
                <div className="p-1 sm:p-2 text-xs sm:text-sm">Activity</div>
                {months.map((month) => (
                  <div
                    key={month}
                    className="p-1 sm:p-2 text-center text-xs sm:text-sm"
                  >
                    {month}
                  </div>
                ))}
              </div>

              {/* Activity Rows */}
              {activities.map((activity, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[120px_repeat(12,1fr)] sm:grid-cols-[200px_repeat(12,1fr)] gap-1 items-center py-1 border-b last:border-b-0 hover:bg-gray-50 transition-colors duration-150"
                >
                  <div className="p-1 sm:p-2 flex items-center gap-1 sm:gap-2">
                    <activity.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-xs sm:text-sm font-medium text-gray-800 truncate">
                      {activity.name}
                    </span>
                  </div>
                  {activity.season.map((active, monthIndex) => (
                    <div
                      key={monthIndex}
                      className={`h-6 sm:h-8 rounded-sm flex items-center justify-center
                      ${
                        active
                          ? "bg-green-100 border border-green-200"
                          : "bg-gray-50"
                      }`}
                    >
                      {active && (
                        <div className="text-green-700">
                          <activity.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4 px-2">
              This calendar illustrates the optimal periods for various
              agricultural activities throughout the year.
            </p>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
