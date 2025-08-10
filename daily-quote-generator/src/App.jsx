import React, { useState, useEffect } from "react";

export default function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to fetch new quote
  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.quotable.io/random");
      const data = await res.json();
      setQuote(data);
    } catch (error) {
      console.error("Error fetching quote:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch initial quote + auto refresh every 30 sec
  useEffect(() => {
    fetchQuote();
    const interval = setInterval(fetchQuote, 30000);
    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f4f4f4",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1>Daily Quote Generator</h1>

      {loading ? (
        <p style={{ fontStyle: "italic" }}>Loading...</p>
      ) : (
        <>
          <p style={{ fontSize: "1.5rem", maxWidth: "600px" }}>
            "{quote?.content}"
          </p>
          <p style={{ marginTop: "10px", fontWeight: "bold" }}>
            — {quote?.author}
          </p>
        </>
      )}

      <button
        onClick={fetchQuote}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "1rem",
          cursor: "pointer",
        }}
      >
        Get New Quote
      </button>
    </div>
  );
}
