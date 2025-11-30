import { useState, useEffect } from "react"
import { Sun, Moon } from "lucide-react"
import { motion } from "framer-motion"

export function Navbar() {
  const [theme, setTheme] = useState("dark")

  // Apply theme to HTML root
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [theme])

  const menuItems = ["About", "Skills", "Education", "Projects", "Contact"]

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-700"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">

        {/* Logo */}
        <h1 className="text-xl font-bold">
          Portfolio<span className="text-sky-400"></span>
        </h1>

        {/* Menu + Theme Button */}
        <div className="flex items-center gap-6 text-gray-300">

          {/* Menu Items */}
          {menuItems.map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ scale: 1.1 }}
              className="relative group hidden sm:block"
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-sky-400 transition-all group-hover:w-full"></span>
            </motion.a>
          ))}

          {/* Toggle Theme */}
          <motion.button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            whileTap={{ scale: 0.85 }}
            className="p-2 rounded-lg bg-gray-800 border border-gray-600"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}
