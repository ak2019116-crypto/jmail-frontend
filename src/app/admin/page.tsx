"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/TopBar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://jmail-backend.ak2019116.workers.dev";

export default function AdminPage() {
  const [adminKey, setAdminKey] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFetchStats = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch(`${API_URL}/api/admin/messages`, {
        headers: { "x-admin-key": adminKey }
      });
      const text = await res.text();
      setOutput(text);
    } catch {
      setOutput("Failed to connect to admin endpoint.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TopBar />
      <main className="container" style={{ maxWidth: 760 }}>
        <section className="panel" style={{ padding: 20 }}>
          <div className="mail-head" style={{ marginBottom: 14 }}>
            <h1 style={{ margin: 0, fontSize: 22 }}>Admin Console</h1>
            <Link href="/" className="btn">
              Home
            </Link>
          </div>

          <form onSubmit={handleFetchStats} className="toolbar">
            <input
              type="password"
              className="input"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Enter ADMIN_KEY"
              required
            />
            <button type="submit" className="btn-gold" disabled={loading}>
              {loading ? "Loading..." : "Load Messages"}
            </button>
          </form>

          {output && (
            <pre
              className="mail-card"
              style={{
                whiteSpace: "pre-wrap",
                overflowX: "auto",
                margin: 0,
                fontSize: 13
              }}
            >
              {output}
            </pre>
          )}
        </section>
      </main>
    </>
  );
}
