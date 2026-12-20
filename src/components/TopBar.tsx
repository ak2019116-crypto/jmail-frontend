"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface TopBarProps {
  email?: string;
  onLogout?: () => void;
}

export function TopBar({ email, onLogout }: TopBarProps) {
  const pathname = usePathname();

  return (
    <header className="topbar">
      <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <Link href="/" className="brand">
          JMail
        </Link>
        <nav style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <Link
            href="/inbox"
            className="btn"
            style={
              pathname?.startsWith("/inbox")
                ? { borderColor: "#eab308", color: "#facc15" }
                : undefined
            }
          >
            Inbox
          </Link>
          <Link
            href="/compose"
            className="btn"
            style={
              pathname?.startsWith("/compose")
                ? { borderColor: "#eab308", color: "#facc15" }
                : undefined
            }
          >
            Compose
          </Link>
          <Link
            href="/admin"
            className="btn"
            style={
              pathname?.startsWith("/admin")
                ? { borderColor: "#eab308", color: "#facc15" }
                : undefined
            }
          >
            Admin
          </Link>
        </nav>
      </div>

      <div className="topbar-right">
        {email && <span className="user-pill">{email}</span>}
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

export default TopBar;
