"use client";

import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, Leaf, LogOut, Bell } from "lucide-react";
// import { Input } from "@/components/ui/input";
import NavigationMenu from "@/components/navigation-menu";
import LoginDialog from "@/components/login-dialog";
import ExportImportDialog from "@/components/export-import-dialog";
import DashboardOverview from "@/components/dashboard-overview";
import ProductionLevels from "@/components/production-levels";
import SeasonalityCalendar from "@/components/seasonality-calendar";
import MarketActivity from "@/components/market-activity";
import BankingActivities from "@/components/banking-activities";
import GovernmentSubsidies from "@/components/government-subsidies";
import InformationPage from "@/components/information-page";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { motion, AnimatePresence, Transition } from "framer-motion";

export default function AgriculturalDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<"admin" | "user">("user");
  const [currentUser, setCurrentUser] = useState<string>("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole("user");
    setCurrentUser("");
  };

  const getPageTitle = () => {
    const titles: { [key: string]: string } = {
      dashboard: "Dashboard Overview",
      production: "Production Analytics",
      seasonality: "Seasonal Planning",
      market: "Market Intelligence",
      banking: "Financial Services",
      subsidies: "Government Programs",
      info: "System Information",
    };
    return titles[currentPage] || "Dashboard";
  };

  const renderCurrentPage = () => {
    const pageVariants = {
      initial: { opacity: 0, y: 20 },
      in: { opacity: 1, y: 0 },
      out: { opacity: 0, y: -20 },
    };

    const pageTransition = {
      type: "tween",
      ease: "anticipate",
      duration: 0.4,
    };

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition as Transition}
        >
          {(() => {
            switch (currentPage) {
              case "dashboard":
                return <DashboardOverview />;
              case "production":
                return <ProductionLevels />;
              case "seasonality":
                return <SeasonalityCalendar />;
              case "market":
                return <MarketActivity userRole={userRole} />;
              case "banking":
                return <BankingActivities />;
              case "subsidies":
                return <GovernmentSubsidies />;
              case "info":
                return <InformationPage />;
              default:
                return <DashboardOverview />;
            }
          })()}
        </motion.div>
      </AnimatePresence>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex items-center justify-center dark:from-gray-900 dark:via-gray-800 dark:to-gray-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
            className="w-16 h-16 mx-auto mb-4"
          >
            <Leaf className="w-full h-full text-emerald-600 dark:text-emerald-400" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
            AgroData
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Loading agricultural insights...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-950">
      {/* Mobile Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="lg:hidden flex items-center justify-between p-4 bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-lg dark:bg-gray-900/80 dark:border-gray-700/50"
      >
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="hover:bg-emerald-50 dark:hover:bg-gray-700"
            >
              <Menu className="h-5 w-5 text-gray-800 dark:text-gray-200" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-[320px] p-0 bg-white/95 backdrop-blur-xl dark:bg-gray-900/95"
          >
            <div className="p-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center space-x-3 mb-8"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                    AgroData
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Agricultural Data
                  </p>
                </div>
              </motion.div>
              <NavigationMenu
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                closeSheet={() => setIsMobileMenuOpen(false)}
              />
              {isAuthenticated && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl dark:from-gray-800 dark:to-gray-700">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center dark:bg-gray-600">
                      <span className="text-sm font-semibold text-emerald-700 dark:text-gray-200">
                        {currentUser.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                        {currentUser}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                        {userRole}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-base font-bold text-gray-800 dark:text-gray-200">
              {getPageTitle()}
            </h1>
            <Badge
              variant="secondary"
              className="text-xs bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800"
            >
              v2.0 Pro
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Toggle for mobile */}
          <ThemeToggle /> {/* Theme Toggle for mobile */}
          {isAuthenticated && (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="hover:bg-emerald-50 dark:hover:bg-gray-700"
              >
                <Bell className="h-4 w-4 text-gray-800 dark:text-gray-200" />
              </Button>
              <ExportImportDialog userRole={userRole} />
            </>
          )}
          {isAuthenticated ? (
            <Button
              variant="ghost"
              onClick={handleLogout}
              size="sm"
              className="hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-300"
            >
              <LogOut className="h-4 w-4 text-gray-800 dark:text-gray-200" />
            </Button>
          ) : (
            <LoginDialog
              setIsAuthenticated={setIsAuthenticated}
              setUserRole={setUserRole}
              setCurrentUser={setCurrentUser}
            />
          )}
        </div>
      </motion.header>

      {/* 
        Use a flex container with h-screen to ensure full viewport height.
        Sidebar remains static, main content is scrollable.
      */}
      <div className="flex h-screen">
        {/* Desktop Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="hidden lg:flex lg:flex-col lg:w-80 h-screen bg-white/80 backdrop-blur-xl border-r border-white/20 shadow-2xl dark:bg-gray-900/80 dark:border-gray-700/50"
        >
          <div className="flex flex-col flex-1">
            <div className="p-8">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center space-x-4 mb-10"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center shadow-xl">
                  <Leaf className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                    AgroData
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Agricultural Data
                  </p>
                </div>
              </motion.div>

              {/* Search Bar */}
              {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative mb-8"
              >
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                <Input
                  placeholder="Search dashboard..."
                  className="pl-10 bg-gray-50/50 border-gray-200/50 focus:bg-white focus:border-emerald-300 transition-all duration-200 dark:bg-gray-800/50 dark:border-gray-700 dark:text-gray-200 dark:focus:bg-gray-800 dark:focus:border-emerald-600"
                />
              </motion.div> */}

              <NavigationMenu
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            </div>

            {/* User Profile Section */}
            {/* <div className="mt-auto p-6 border-t border-gray-100/50 dark:border-gray-700/50">
              {isAuthenticated ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl dark:from-gray-800 dark:to-gray-700"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-lg font-bold text-white">
                      {currentUser.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 dark:text-gray-200">
                      {currentUser}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                      {userRole} Access
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:bg-emerald-100 dark:hover:bg-gray-700"
                  >
                    <Settings className="h-4 w-4 text-gray-800 dark:text-gray-200" />
                  </Button>
                </motion.div>
              ) : (
                <div className="text-center">
                  <LoginDialog
                    setIsAuthenticated={setIsAuthenticated}
                    setUserRole={setUserRole}
                    setCurrentUser={setCurrentUser}
                  />
                </div>
              )}
            </div> */}
          </div>
        </motion.aside>

        {/* Main Content */}
        {/* 
          The main content area is set to be scrollable (overflow-y-auto) and fills the remaining width.
          It also uses h-screen to match the sidebar height.
        */}
        <main className="flex-1 flex flex-col">
          {/* Desktop Header */}
          <motion.header
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="hidden lg:flex lg:items-center lg:justify-between lg:p-4 lg:px-8 border-0 shadow-sm border-b border-white/20 bg-white/80 backdrop-blur-xl"
          >
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent dark:from-gray-200 dark:to-gray-400">
                  {getPageTitle()}
                </h1>
                <p className="text-gray-500 mt-0.5 text-sm dark:text-gray-400">
                  Real-time agricultural insights and analytics
                </p>
              </div>
              <Badge className="bg-gradient-to-r from-emerald-500 to-green-600 text-white border-0 shadow-lg">
                v2.0 Pro
              </Badge>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle /> {/* Theme Toggle for desktop */}
              {/* Theme Toggle for desktop */}
              {isAuthenticated && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hover:bg-emerald-50 relative dark:hover:bg-gray-700"
                  >
                    <Bell className="h-4 w-4 text-gray-800 dark:text-gray-200" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
                  </Button>
                  <ExportImportDialog userRole={userRole} />
                </>
              )}
              {isAuthenticated ? (
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-200 bg-transparent dark:text-gray-200 dark:border-gray-700 dark:hover:bg-red-900/30 dark:hover:text-red-300 dark:hover:border-red-800"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              ) : (
                <LoginDialog
                  setIsAuthenticated={setIsAuthenticated}
                  setUserRole={setUserRole}
                  setCurrentUser={setCurrentUser}
                />
              )}
            </div>
          </motion.header>

          {/* Page Content */}
          <div className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto">
            {renderCurrentPage()}
          </div>
        </main>
      </div>
    </div>
  );
}
