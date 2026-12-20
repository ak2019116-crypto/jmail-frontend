"use client";

import Link from "next/link";

export function TopBar({
  email,
  onLogout
}: {
  email?: string;
  onLogout?: () => void;
}) {
  return (
    <header className="topbar">
      <Link href="/" className="brand">
        JMail
      </Link>
      <div className="topbar-right">
        {email && <span className="user-pill">{email}</span>}
        <Link href="/compose" className="btn">
          Compose
        </Link>
        <Link href="/admin" className="btn">
          Admin
        </Link>
        {onLogout ? (
          <button type="button" className="btn" onClick={onLogout}>
            Logout
          </button>
        ) : (
          <Link href="/" className="btn">
            Switch
          </Link>
        )}
      </div>
    </header>
  );
}
