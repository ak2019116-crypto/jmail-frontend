"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export interface TopBarProps {
  email?: string;
  onLogout?: () => void;
}

const NAV_ITEMS = [
  { href: "/inbox", label: "Inbox" },
  { href: "/compose", label: "Compose" }
];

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
          <span className="menu-label">Menu</span>
        </button>

        <Link href="/" className="brand">
          JMail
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
                {item.label}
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
              <span className="muted">Navigation</span>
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
                  {item.label}
                </Link>
              );
            })}

            <div className="drawer-divider" />

            <Link
              href="/"
              className="drawer-item"
              onClick={() => setMenuOpen(false)}
            >
              Switch Account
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
                Logout
              </button>
            )}
          </nav>
        )}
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
