"use client";

import { useEffect, useMemo, useState } from "react";
import { TopBar } from "@/components/TopBar";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://jmail-backend.ak2019116.workers.dev";
const MAIL_DOMAIN = process.env.NEXT_PUBLIC_MAIL_DOMAIN || "jmail.com";

type MailItem = {
  id: string;
  from?: string;
  to?: string;
  subject?: string;
  body?: string;
  otp?: string;
  isNew?: boolean;
  created_at?: string;
  provider?: "jmail" | "external";
};

function extractOtp(item: MailItem): string {
  if (item.otp) return item.otp;
  const match = `${item.subject || ""} ${item.body || ""}`.match(/\b\d{4,8}\b/);
  return match ? match[0] : "";
}

export default function InboxPage() {
  const [email, setEmail] = useState(`demo@${MAIL_DOMAIN}`);
  const [tab, setTab] = useState<"mails" | "otp" | "transfers">("mails");
  const [query, setQuery] = useState("");
  const [onlyOtp, setOnlyOtp] = useState(false);
  const [mails, setMails] = useState<MailItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeMail, setActiveMail] = useState<MailItem | null>(null);
  const [lastUpdate, setLastUpdate] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const e = p.get("email");
    if (e) setEmail(e);
  }, []);

  const fetchInbox = async (target: string) => {
    try {
      const res = await fetch(`${API_URL}/api/messages?email=${encodeURIComponent(target)}`);
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      const list: MailItem[] = Array.isArray(data) ? data : data.messages || [];
      setMails(list);
      setLastUpdate(new Date().toLocaleTimeString());
    } catch {
      setMails([]);
      setLastUpdate(new Date().toLocaleTimeString());
    }
  };

  useEffect(() => {
    fetchInbox(email);
    const timer = setInterval(() => fetchInbox(email), 10000);
    return () => clearInterval(timer);
  }, [email]);

  const filtered = useMemo(() => {
    return mails.filter((m) => {
      const otp = extractOtp(m);
      if (tab === "otp" && !otp) return false;
      if (onlyOtp && !otp) return false;
      if (!query.trim()) return true;
      const hay = `${m.from || ""} ${m.to || ""} ${m.subject || ""} ${m.body || ""} ${otp}`.toLowerCase();
      return hay.includes(query.toLowerCase());
    });
  }, [mails, tab, onlyOtp, query]);

  const otpCount = useMemo(() => mails.filter((m) => Boolean(extractOtp(m))).length, [mails]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectAll = () => {
    if (selectedIds.length === filtered.length) setSelectedIds([]);
    else setSelectedIds(filtered.map((m) => m.id));
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setNotice(`Copied: ${text}`);
    } catch {
      setNotice("Copy failed");
    }
  };

  const transferSelected = async () => {
    if (!selectedIds.length) {
      setNotice("Select at least one mail first.");
      return;
    }
    setNotice(`Prepared transfer for ${selectedIds.length} item(s).`);
  };

  return (
    <>
      <TopBar email={email} onLogout={() => (window.location.href = "/")} />
      <main className="container">
        <div className="tabs">
          <button className={`tab ${tab === "mails" ? "active" : ""}`} onClick={() => setTab("mails")}>
            Mails <span className="badge">{mails.length}</span>
          </button>
          <button className={`tab ${tab === "otp" ? "active" : ""}`} onClick={() => setTab("otp")}>
            OTP Inbox <span className="badge">{otpCount}</span>
          </button>
          <button className={`tab ${tab === "transfers" ? "active" : ""}`} onClick={() => setTab("transfers")}>
            Transfers <span className="badge">{selectedIds.length}</span>
          </button>
        </div>

        <section className="panel">
          {tab === "transfers" ? (
            <div>
              <h2 style={{ margin: "0 0 8px", fontSize: 18 }}>Address & Mail Transfers</h2>
              <p className="muted">Selected IDs: {selectedIds.length ? selectedIds.join(", ") : "None"}</p>
              <button className="btn-gold" onClick={transferSelected}>
                Start Transfer
              </button>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 12 }}>
                <div>
                  <strong>{tab === "otp" ? "All incoming OTP mails" : "Mailbox"}</strong>
                  <div className="muted">
                    Checking {mails.length} mail(s) automatically every 10s · Last update: {lastUpdate || "—"}
                  </div>
                </div>
                {tab === "otp" && (
                  <label className="muted" style={{ display: "inline-flex", gap: 6, alignItems: "center", cursor: "pointer" }}>
                    <input type="checkbox" checked={onlyOtp} onChange={(e) => setOnlyOtp(e.target.checked)} />
                    Only OTP codes
                  </label>
                )}
              </div>

              <div className="toolbar">
                <input
                  className="input"
                  placeholder="Search mail..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button type="button" className="btn" onClick={selectAll}>
                  {selectedIds.length === filtered.length && filtered.length > 0 ? "Unselect all" : "Select all"}
                </button>
                <button type="button" className="btn-gold" onClick={transferSelected}>
                  Transfer selected
                </button>
              </div>

              {notice && <p className="muted" style={{ color: "#facc15" }}>{notice}</p>}

              {filtered.length === 0 ? (
                <p className="muted">No messages in this view yet.</p>
              ) : (
                filtered.map((m) => {
                  const otp = extractOtp(m);
                  return (
                    <article key={m.id} className="mail-card">
                      <div className="mail-head">
                        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(m.id)}
                            onChange={() => toggleSelect(m.id)}
                          />
                          <strong>{m.to || email}</strong>
                          {m.isNew && <span className="new-tag">NEW</span>}
                        </div>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <span className="muted">{m.created_at || ""}</span>
                          <button type="button" className="btn-chip" onClick={() => setActiveMail(m)}>
                            Inbox
                          </button>
                        </div>
                      </div>

                      <div className="muted" style={{ marginTop: 6 }}>
                        {m.from || "noreply"} — {m.subject || "(No subject)"}
                      </div>

                      {otp && (
                        <div className="otp-row">
                          <span className="otp-code">{otp}</span>
                          <button type="button" className="btn-chip" onClick={() => copyText(otp)}>
                            Copy
                          </button>
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </>
          )}
        </section>

        {activeMail && (
          <section className="panel" style={{ marginTop: 16 }}>
            <div className="mail-head">
              <h3 style={{ margin: 0 }}>{activeMail.subject || "(No subject)"}</h3>
              <button type="button" className="btn" onClick={() => setActiveMail(null)}>
                Close
              </button>
            </div>
            <p className="muted">From: {activeMail.from || "—"} · To: {activeMail.to || email}</p>
            <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", margin: 0 }}>
              {activeMail.body || ""}
            </pre>
          </section>
        )}
      </main>
    </>
  );
}
