// src/context/ThemeContext.jsx
import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarTheme, setSidebarTheme] = useState('light'); // ✅ Default to Clean Light
  const [isTopNav, setIsTopNav] = useState(false);

  return (
    <ThemeContext.Provider value={{ 
      isDarkMode, 
      setIsDarkMode,
      sidebarTheme, 
      setSidebarTheme,
      isTopNav,
      setIsTopNav
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}