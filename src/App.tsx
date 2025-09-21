import React, { createContext, useContext, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { HomePageLight } from "./screens/HomePageLight/HomePageLight";
import { HomePageDark } from "./screens/HomePageDark/HomePageDark";
import { OrdersListLight } from "./routes/OrdersListLight/screens/OrdersListLight";
import { OrdersListDark } from "./routes/OrdersListDark/screens/OrdersListDark";

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <Router>
        <div className="min-h-screen">
          <Routes>
            <Route 
              path="/" 
              element={isDarkMode ? <HomePageDark /> : <HomePageLight />} 
            />
            <Route 
              path="/orders" 
              element={isDarkMode ? <OrdersListDark /> : <OrdersListLight />} 
            />
            <Route 
              path="*" 
              element={<Navigate to="/" replace />} 
            />
          </Routes>
        </div>
      </Router>
    </ThemeContext.Provider>
  );
}

export default App;
