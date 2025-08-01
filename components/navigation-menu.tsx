"use client";

import {
  Home,
  BarChartIcon,
  Calendar,
  TrendingUp,
  Building2,
  DollarSign,
  Info,
  Map,
} from "lucide-react";
import { motion } from "framer-motion";

interface NavigationMenuProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  closeSheet?: () => void;
}

export default function NavigationMenu({
  currentPage,
  setCurrentPage,
  closeSheet,
}: NavigationMenuProps) {
  const mainMenuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "production",
      label: "Production Analytics",
      icon: BarChartIcon,
      color: "from-emerald-500 to-emerald-600",
    },
    {
      id: "seasonality",
      label: "Seasonal Planning",
      icon: Calendar,
      color: "from-purple-500 to-purple-600",
    },
    {
      id: "market",
      label: "Market Intelligence",
      icon: TrendingUp,
      color: "from-orange-500 to-orange-600",
    },
    {
      id: "banking",
      label: "Financial Services",
      icon: Building2,
      color: "from-indigo-500 to-indigo-600",
    },
    {
      id: "subsidies",
      label: "Government Programs",
      icon: DollarSign,
      color: "from-green-500 to-green-600",
    },
    {
      id: "info",
      label: "System Information",
      icon: Info,
      color: "from-gray-500 to-gray-600",
    },
  ];

  const regionalMenuItems = [
    { id: "prishtina", label: "Prishtina Region", icon: Map },
    { id: "prizren", label: "Prizren Region", icon: Map },
    { id: "peja", label: "Peja Region", icon: Map },
  ];

  const handleNavigationClick = (pageId: string) => {
    setCurrentPage(pageId);
    if (closeSheet) {
      closeSheet();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <nav className="space-y-6">
      {/* Main Navigation Group */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h3 className="text-xs font-bold uppercase text-gray-400 mb-4 px-3 tracking-wider">
          Main Menu
        </h3>
        <div className="space-y-3">
          {mainMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <motion.button
                key={item.id}
                variants={itemVariants}
                onClick={() => handleNavigationClick(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-2.5 rounded-2xl text-left transition-all duration-300 group relative overflow-hidden
                ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-xl shadow-emerald-500/25"
                    : "text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-emerald-50 hover:text-emerald-700"
                }`}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300
                  ${
                    isActive
                      ? "bg-white/20 shadow-lg"
                      : `bg-gradient-to-br ${item.color} text-white shadow-md group-hover:shadow-lg`
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute right-2 w-2 h-2 bg-white rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Regional Data Group */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h3 className="text-xs font-bold uppercase text-gray-400 mb-2 pt-6 px-3 tracking-wider">
          Regional Insights
        </h3>
        <div className="space-y-2">
          {regionalMenuItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                variants={itemVariants}
                onClick={() => handleNavigationClick(item.id)}
                className="w-full flex items-center gap-4 px-4 py-2 rounded-2xl text-left transition-all duration-300 text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-indigo-700 group"
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white shadow-md group-hover:shadow-lg transition-all duration-300">
                  <Icon className="h-3 w-3" />
                </div>
                <span className="font-medium text-sm">{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Footer */}
      {/* 
        Footer is now absolutely positioned at the bottom of the sidebar.
        The parent <nav> must have relative or flex column + min-h-screen for this to work.
      */}
      <div className="absolute bottom-2 left-0 right-0 flex-1 shrink-0 mt-auto p-6 px-2 border-t border-gray-200 dark:border-gray-700 pt-4 pb-4 text-center text-xs text-gray-400 dark:text-gray-500 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl">
        <p>
          Developed by{" "}
          <a
            href="https://pito.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            Shpetim Haxhiu
          </a>
        </p>
        <p>© 2025 AgroData - All rights reserved</p>
      </div>
    </nav>
  );
}
