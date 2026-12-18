"use client";
import { useState } from "react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 1000 }}>
      {open && (
        <iframe
          src="https://cdn.botpress.cloud/webchat/v3.7/shareable.html?configUrl=https://files.bpcontent.cloud/2026/12/09/17/20261209175956-YVL5EUDS.json"
          title="Brew Bloom Chatbot Demo"
          style={{
            width: "min(360px, 90vw)",
            height: 520,
            border: "none",
            borderRadius: 12,
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
            marginBottom: 10,
            display: "block",
          }}
        />
      )}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          border: "none",
          background: "#6f4e37",
          color: "white",
          fontSize: 24,
          cursor: "pointer",
          float: "right",
        }}
      >
        {open ? "✕" : "💬"}
      </button>
    </div>
  );
}