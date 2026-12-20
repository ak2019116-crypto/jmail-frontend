"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "../components/TopBar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://jmail-backend.ak2019116.workers.dev";
const MAIL_DOMAIN = process.env.NEXT_PUBLIC_MAIL_DOMAIN || "jmail.com";

export default function HomePage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState("Ready");

  const checkHealth = async () => {
    setStatus("Checking...");
    try {
      const res = await fetch(`${API_URL}/api/health`);
      if (!res.ok) {
        setStatus(`Backend issue (HTTP ${res.status})`);
        return;
      }
      const data = await res.json();
      setStatus(
        data?.ok
          ? `Connected: ${data.service || "JMail"} (${data.domain || MAIL_DOMAIN})`
          : "Backend response issue"
      );
    } catch {
      setStatus("Could not connect to backend");
    }
  };

  const handleOpen = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = username.trim().toLowerCase();
    if (!clean) return;
    const fullEmail = clean.includes("@") ? clean : `${clean}@${MAIL_DOMAIN}`;
    router.push(`/inbox?email=${encodeURIComponent(fullEmail)}`);
  };

  return (
    <>
      <TopBar />
      <main className="container" style={{ maxWidth: 560, marginTop: 48 }}>
        <div className="panel" style={{ padding: 22 }}>
          <h1 style={{ margin: "0 0 6px", fontSize: 24 }}>JMail</h1>
          <p className="muted" style={{ margin: "0 0 18px" }}>
            {status} · Domain: {MAIL_DOMAIN}
          </p>

          <form onSubmit={handleOpen} className="toolbar" style={{ marginBottom: 12 }}>
            <input
              type="text"
              className="input"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <span className="muted" style={{ alignSelf: "center" }}>
              @{MAIL_DOMAIN}
            </span>
            <button type="submit" className="btn-gold">
              Open
            </button>
          </form>

          <button type="button" className="btn" onClick={checkHealth}>
            Test /api/health
          </button>
        </div>
      </main>
    </>
  );
}
