import React from "react";

export default function ThemedBox({ theme, text }) {
  const styles = {
    padding: "20px",
    margin: "10px 0",
    borderRadius: "8px",
    backgroundColor: theme === "light" ? "#fff" : "#444",
    color: theme === "light" ? "#000" : "#fff",
    boxShadow: theme === "light"
      ? "0 2px 5px rgba(0,0,0,0.1)"
      : "0 2px 5px rgba(0,0,0,0.5)",
  };

  return <div style={styles}>{text}</div>;
}
