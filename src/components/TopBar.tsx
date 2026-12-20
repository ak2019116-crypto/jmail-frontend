"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface TopBarProps {
  email?: string;
  onLogout?: () => void;
}

const NAV_ITEMS = [
  { href: "/inbox", label: "Inbox", kind: "inbox" as const },
  { href: "/compose", label: "Compose", kind: "compose" as const }
];

function InboxIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  );
}

function ComposeIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function TopBar({ email, onLogout }: TopBarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        menuWrapRef.current &&
        !menuWrapRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="topbar">
      <div className="topbar-left" ref={menuWrapRef}>
        <button
          type="button"
          className="menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="topbar-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="menu-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <Link href="/" className="brand-card" aria-label="JMail Home">
          <span className="jm-badge" aria-hidden="true">
            JM
          </span>
          <span className="brand-stack">
            <span className="brand-title">JMail</span>
            <span className="brand-sub">
              <InboxIcon />
              <span>Inbox</span>
            </span>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "active" : ""}`}
              >
                {item.kind === "inbox" ? <InboxIcon /> : <ComposeIcon />}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {menuOpen && (
          <nav
            id="topbar-drawer"
            className="nav-drawer"
            aria-label="Mobile menu"
          >
            <div className="drawer-header">
              <span className="muted">JMail Menu</span>
              {email && <span className="user-pill">{email}</span>}
            </div>

            {NAV_ITEMS.map((item) => {
              const active = pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`drawer-item ${active ? "active" : ""}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.kind === "inbox" ? <InboxIcon /> : <ComposeIcon />}
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="drawer-divider" />

            <Link
              href="/"
              className="drawer-item"
              onClick={() => setMenuOpen(false)}
            >
              <span>Switch Account</span>
            </Link>

            {onLogout && (
              <button
                type="button"
                className="drawer-item drawer-danger"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
              >
                <span>Logout</span>
              </button>
            )}
          </nav>
        )}
      </div>

      <div className="topbar-right">
        <Link
          href={email ? `/inbox?email=${encodeURIComponent(email)}` : "/inbox"}
          className={`icon-pill ${pathname?.startsWith("/inbox") ? "active" : ""}`}
          aria-label="Open Inbox"
        >
          <InboxIcon />
          <span>Inbox</span>
        </Link>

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
