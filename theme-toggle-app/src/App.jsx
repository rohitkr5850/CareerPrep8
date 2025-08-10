import React, { useState, useEffect } from "react";
import ThemedBox from "./components/ThemedBox";

export default function ThemeApp() {
  // Load saved theme from localStorage or default to light
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: theme === "light" ? "#f9f9f9" : "#222",
        color: theme === "light" ? "#000" : "#fff",
        padding: "20px",
      }}
    >
      <h1>Theme Toggle App</h1>
      <button
        onClick={toggleTheme}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Switch to {theme === "light" ? "Dark" : "Light"} Theme
      </button>

      {/* Render multiple ThemedBox components */}
      <ThemedBox theme={theme} text="Box 1 Content" />
      <ThemedBox theme={theme} text="Box 2 Content" />
      <ThemedBox theme={theme} text="Box 3 Content" />
    </div>
  );
}
