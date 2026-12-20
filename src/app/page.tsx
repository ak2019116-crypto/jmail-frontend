"use client";
import { useEffect, useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://jmail-backend.ak2019116.workers.dev";
const MAIL_DOMAIN = process.env.NEXT_PUBLIC_MAIL_DOMAIN || "jmail.com";

export default function HomePage() {
  const [status, setStatus] = useState("Checking backend...");
  const [username, setUsername] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((res) => res.json())
      .then((data) => {
        if (data?.ok) setStatus(`Connected: ${data.service} (${data.domain})`);
        else setStatus("Backend response issue");
      })
      .catch(() => setStatus("Could not connect to backend"));
  }, []);

  const handleOpenInbox = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = username.trim();
    if (!clean) return;
    const fullEmail = clean.includes("@") ? clean : `${clean}@${MAIL_DOMAIN}`;
    window.location.href = `/inbox?email=${encodeURIComponent(fullEmail)}`;
  };

  return (
    <main style={{ maxWidth: 520, margin: "72px auto", padding: 24 }}>
      <h1 style={{ fontSize: 30, marginBottom: 8 }}>JMail</h1>
      <p style={{ color: "#555", marginBottom: 24 }}>{status}</p>

      <form onSubmit={handleOpenInbox} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ flex: 1, padding: 10, border: "1px solid #ccc", borderRadius: 6 }}
        />
        <span style={{ alignSelf: "center", color: "#555" }}>@{MAIL_DOMAIN}</span>
        <button
          type="submit"
          style={{
            padding: "10px 16px",
            background: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer"
          }}
        >
          Open
        </button>
      </form>
    </main>
  );
}
