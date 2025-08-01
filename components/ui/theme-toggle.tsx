"use client"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

/**
 * A button to toggle between light and dark themes.
 * @returns {JSX.Element} The theme toggle button.
 */
export function ThemeToggle() {
  const { setTheme, theme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light")
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
    >
      <motion.div
        key={theme}
        initial={{ rotate: 0, opacity: 0 }}
        animate={{ rotate: theme === "light" ? 0 : 180, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {theme === "light" ? <Sun className="h-5 w-5 text-yellow-500" /> : <Moon className="h-5 w-5 text-blue-300" />}
      </motion.div>
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
