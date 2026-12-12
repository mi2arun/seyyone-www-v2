'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Avoid hydration mismatch by only rendering after mount
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-900 flex items-center justify-center opacity-0">
        <span className="sr-only">Loading theme toggle...</span>
      </div>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <div className="relative group">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-900 border border-transparent dark:border-gray-700 text-gray-700 dark:text-gray-200 transition-colors"
        aria-label="Toggle theme"
      >
        <span className="sr-only">Toggle theme</span>
        <div className="relative w-5 h-5 flex items-center justify-center">
          <Sun
            className={`absolute w-5 h-5 transition-all duration-300 ${
              isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
          />
          <Moon
            className={`absolute w-5 h-5 transition-all duration-300 ${
              isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
            }`}
          />
        </div>
      </motion.button>
      <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 w-max px-2 py-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50">
        {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-b-gray-900 dark:border-b-white"></div>
      </div>
    </div>
  );
}
