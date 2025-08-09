import React, { useState } from "react";

export default function App() {
  const generateRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const generatePalette = () => {
    return Array.from({ length: 5 }, () => generateRandomColor());
  };

  const generateAllPalettes = () => {
    return Array.from({ length: 30 }, () => generatePalette());
  };

  const [palettes, setPalettes] = useState(generateAllPalettes());
  const [copied, setCopied] = useState(null);

  const handleCopy = (color) => {
    navigator.clipboard.writeText(color);
    setCopied(color);
    setTimeout(() => setCopied(null), 1000);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎨 Color Palette Generator</h1>
      <div style={styles.grid}>
        {palettes.map((palette, idx) => (
          <div key={idx} style={styles.palette}>
            {palette.map((color, cIdx) => (
              <div
                key={cIdx}
                style={{
                  ...styles.colorBox,
                  backgroundColor: color,
                  color: "#fff",
                }}
                onClick={() => handleCopy(color)}
              >
                <span style={styles.colorText}>
                  {copied === color ? "Copied!" : color}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <button
        style={styles.generateBtn}
        onClick={() => setPalettes(generateAllPalettes())}
      >
        ➕ Generate New Palette
      </button>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "sans-serif",
    background: "#f9f9f9",
    minHeight: "100vh",
    padding: "1rem",
    position: "relative",
  },
  title: {
    textAlign: "center",
    marginBottom: "1.5rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "1rem",
  },
  palette: {
    display: "grid",
    gridTemplateRows: "repeat(5, 60px)",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    cursor: "pointer",
  },
  colorBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "0.8rem",
    transition: "transform 0.2s ease",
  },
  colorText: {
    background: "rgba(0,0,0,0.3)",
    padding: "2px 5px",
    borderRadius: "4px",
  },
  generateBtn: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    padding: "10px 16px",
    backgroundColor: "#333",
    color: "#fff",
    border: "none",
    borderRadius: "50px",
    cursor: "pointer",
    fontSize: "14px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
  },
};
