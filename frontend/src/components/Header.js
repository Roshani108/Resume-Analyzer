import React from "react";

export default function Header({ onReset, showReset }) {
  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(250,250,247,0.88)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid #EAEAF0",
      padding: "0 28px", height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <div onClick={onReset} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
        {/* Logo mark */}
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, #5B4CF5 0%, #7B6FF7 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 12px rgba(91,76,245,0.3)",
        }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="2" y="2" width="14" height="2" rx="1" fill="white" opacity="0.9"/>
            <rect x="2" y="6" width="10" height="2" rx="1" fill="white" opacity="0.7"/>
            <rect x="2" y="10" width="12" height="2" rx="1" fill="white" opacity="0.7"/>
            <rect x="2" y="14" width="7" height="2" rx="1" fill="white" opacity="0.5"/>
            <circle cx="14" cy="13" r="3" fill="white" opacity="0.95"/>
            <path d="M13 13l1 1 2-2" stroke="#5B4CF5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: "#0A0A0F", letterSpacing: "-0.3px" }}>ResumeAI</div>
        </div>
      </div>

      <nav style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {showReset && (
          <button className="btn-ghost" onClick={onReset}>← New Analysis</button>
        )}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "7px 14px", borderRadius: 100,
          background: "#E6FAF5", border: "1px solid #B3EFE0",
        }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#00C896", animation: "pulse-dot 2s ease-in-out infinite" }} />
          <span style={{ fontSize: 12, color: "#00A87E", fontWeight: 500 }}>AI Ready</span>
        </div>
      </nav>
    </header>
  );
}
