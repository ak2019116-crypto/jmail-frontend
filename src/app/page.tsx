"use client";
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://jmail-backend.ak2019116.workers.dev";
const MAIL_DOMAIN = process.env.NEXT_PUBLIC_MAIL_DOMAIN || "jmail.com";

export default function HomePage() {
  const [status, setStatus] = useState("Checking backend...");
  const [email, setEmail] = useState("");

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
    if (!email.trim()) return;
    const fullEmail = email.includes("@") ? email : `${email}@${MAIL_DOMAIN}`;
    window.location.href = `/inbox?email=${encodeURIComponent(fullEmail)}`;
  };

  return (
    <main style={{ maxWidth: 480, margin: "80px auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>JMail</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>{status}</p>

      <form onSubmit={handleOpenInbox} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          placeholder={`username`}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ flex: 1, padding: 10, border: "1px solid #ccc", borderRadius: 6 }}
        />
        <span style={{ alignSelf: "center", color: "#555" }}>@{MAIL_DOMAIN}</span>
        <button
          type="submit"
          style={{ padding: "10px 16px", background: "#0070f3", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}
        >
          Open
        </button>
      </form>

      <div style={{ marginTop: 24, display: "flex", gap: 16 }}>
        <a href="/compose" style={{ color: "#0070f3" }}>Compose Mail</a>
        <a href="/admin" style={{ color: "#0070f3" }}>Admin Panel</a>
      </div>
    </main>
  );
}
