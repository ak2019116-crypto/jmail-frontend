"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TopBar } from "../../components/TopBar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://jmail-backend.ak2019116.workers.dev";
const MAIL_DOMAIN = process.env.NEXT_PUBLIC_MAIL_DOMAIN || "jmail.com";

export default function ComposePage() {
  const [from, setFrom] = useState(`demo@${MAIL_DOMAIN}`);
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryEmail = params.get("email");
    if (queryEmail) {
      setFrom(queryEmail);
    }
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setMsg("");

    try {
      const res = await fetch(`${API_URL}/api/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: from.trim(),
          to: to.trim(),
          subject: subject.trim(),
          body
        })
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setMsg("Email sent successfully.");
      setTo("");
      setSubject("");
      setBody("");
    } catch {
      setMsg("Failed to send. Check backend route /api/send.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <TopBar email={from} />
      <main className="container" style={{ maxWidth: 640 }}>
        <section className="panel" style={{ padding: 20 }}>
          <div className="mail-head" style={{ marginBottom: 14 }}>
            <h1 style={{ margin: 0, fontSize: 22 }}>Compose Mail</h1>
            <Link href={`/inbox?email=${encodeURIComponent(from)}`} className="btn">
              Back to Inbox
            </Link>
          </div>

          <form onSubmit={handleSend} style={{ display: "grid", gap: 12 }}>
            <input
              type="email"
              className="input"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder={`from@${MAIL_DOMAIN}`}
              required
            />
            <input
              type="email"
              className="input"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder={`recipient@${MAIL_DOMAIN}`}
              required
            />
            <input
              type="text"
              className="input"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              required
            />
            <textarea
              rows={7}
              className="input"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your message..."
              required
              style={{ resize: "vertical", fontFamily: "inherit" }}
            />
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <button type="submit" className="btn-gold" disabled={sending}>
                {sending ? "Sending..." : "Send Mail"}
              </button>
              {msg && (
                <span className="muted" style={{ color: "#facc15" }}>
                  {msg}
                </span>
              )}
            </div>
          </form>
        </section>
      </main>
    </>
  );
}
