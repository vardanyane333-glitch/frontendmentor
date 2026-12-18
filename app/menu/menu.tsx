"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./menu.module.css";

type MenuName = "explore" | "companies";

const exploreLinks = [
  { label: "Learning paths", href: "/learning-paths", icon: "path" },
  { label: "Challenges", href: "/challenges", icon: "devices" },
  { label: "Solutions", href: "/solutions", icon: "code" },
  { label: "Articles", href: "/articles", icon: "articles" },
  { label: "Guides", href: "/guides", icon: "guide" },
] as const;

const companyLinks = [
  { label: "Hire developers", href: "/hire-developers", icon: "person" },
  { label: "Train developers", href: "/train-developers", icon: "cap" },
] as const;

function MenuIcon({ name }: { name: string }) {
  const common = {
    "aria-hidden": true as const,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 28 28",
  };

  switch (name) {
    case "path":
      return (
        <svg {...common}>
          <path d="M5 4h13l5 5v15H5z" />
          <path d="M18 4v5h5M9 14h8M9 18h8" />
        </svg>
      );
    case "devices":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="17" height="14" rx="1.5" />
          <path d="M8 23h7M11.5 19v4" />
          <rect x="17" y="11" width="8" height="12" rx="1" />
        </svg>
      );
    case "code":
      return (
        <svg {...common}>
          <path d="m9 7-6 7 6 7M19 7l6 7-6 7M16 4l-4 20" />
        </svg>
      );
    case "articles":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="19" height="21" rx="1.5" />
          <path d="M8 8h4v5H8zM15 9h5M15 13h5M8 17h12M8 21h12" />
          <path d="M2 7v17a2 2 0 0 0 2 2" />
        </svg>
      );
    case "guide":
      return (
        <svg {...common}>
          <rect x="6" y="3" width="17" height="21" rx="2" />
          <path d="M10 8h9M10 12h9M10 18h9M4 25h18" />
        </svg>
      );
    case "person":
      return (
        <svg {...common}>
          <circle cx="14" cy="7" r="4" />
          <path d="M5 24a9 9 0 0 1 18 0M14 16v8M10 17l4 4 4-4" />
        </svg>
      );
    case "cap":
      return (
        <svg {...common}>
          <path d="m2 10 12-6 12 6-12 6-12-6Z" />
          <path d="M7 13v5c4 3 10 3 14 0v-5M25 11v7" />
          <path d="M10 22h8" />
        </svg>
      );
    default:
      return null;
  }
}

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`${styles.chevron} ${expanded ? styles.chevronOpen : ""}`}
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="m3 6 5 5 5-5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function Menu() {
  const [openMenu, setOpenMenu] = useState<MenuName | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSections, setMobileSections] = useState({
    explore: true,
    companies: false,
  });
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        setOpenMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function toggleMenu(menu: MenuName) {
    setOpenMenu((current) => (current === menu ? null : menu));
  }

  function toggleMobileSection(menu: MenuName) {
    setMobileSections((current) => ({
      ...current,
      [menu]: !current[menu],
    }));
  }

  return (
    <header className={styles.header}>
      <Link aria-label="Frontend Mentor home" className={styles.logo} href="/">
        <img
          className={styles.logoMark}
          src="https://www.frontendmentor.io/images/logo-desktop.svg"
          alt=""
        />
      </Link>

      <div className={styles.mobileTop}>
        <button
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={styles.mobileToggle}
          onClick={() => setMobileOpen((current) => !current)}
          type="button"
        >
          {mobileOpen ? (
            <svg aria-hidden="true" fill="none" viewBox="0 0 32 32">
              <path
                d="m5 5 22 22M27 5 5 27"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="3"
              />
            </svg>
          ) : (
            <svg aria-hidden="true" fill="none" viewBox="0 0 32 32">
              <path
                d="M4 8h24M4 16h24M4 24h24"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="3"
              />
            </svg>
          )}
        </button>

        <Link
          aria-label="Frontend Mentor home"
          className={styles.mobileLogo}
          href="/"
        >
          <img
            className={styles.logoMark}
            src="https://www.frontendmentor.io/images/logo-mobile.svg"
            alt=""
          />
        </Link>

        <a className={styles.loginButton} href="/api/login/github">
          <span>Log in&nbsp; with GitHub</span>
          <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.76-.24.76-.53v-2.03c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 1.95 3.32 1.48.1-.72.4-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.1-2.96 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.1-1.43 3.05-1.14 3.05-1.14.6 1.54.22 2.68.1 2.96.72.78 1.16 1.78 1.16 3 0 4.27-2.6 5.21-5.08 5.49.4.34.76 1.02.76 2.06V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
          </svg>
        </a>
      </div>

      <nav
        aria-label="Main navigation"
        className={styles.navigation}
        ref={menuRef}
      >
        <div className={styles.menuGroup}>
          <button
            aria-controls="explore-menu"
            aria-expanded={openMenu === "explore"}
            className={styles.menuButton}
            onClick={() => toggleMenu("explore")}
            type="button"
          >
            Explore <Chevron expanded={openMenu === "explore"} />
          </button>

          {openMenu === "explore" && (
            <div
              className={`${styles.dropdown} ${styles.exploreDropdown}`}
              id="explore-menu"
            >
              {exploreLinks.map((item) => (
                <Link
                  className={styles.dropdownLink}
                  href={item.href}
                  key={item.label}
                  onClick={() => setOpenMenu(null)}
                >
                  <MenuIcon name={item.icon} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className={styles.menuGroup}>
          <button
            aria-controls="companies-menu"
            aria-expanded={openMenu === "companies"}
            className={styles.menuButton}
            onClick={() => toggleMenu("companies")}
            type="button"
          >
            For companies <Chevron expanded={openMenu === "companies"} />
          </button>

          {openMenu === "companies" && (
            <div
              className={`${styles.dropdown} ${styles.companyDropdown}`}
              id="companies-menu"
            >
              {companyLinks.map((item) => (
                <Link
                  className={styles.dropdownLink}
                  href={item.href}
                  key={item.label}
                  onClick={() => setOpenMenu(null)}
                >
                  <MenuIcon name={item.icon} />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link className={styles.proLink} href="/pro">
          Unlock <span className={styles.proBadge}>Pro</span>
        </Link>

        <a className={styles.loginButton} href="/api/login/github">
          <span>Log in&nbsp; with GitHub</span>
          <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.76-.24.76-.53v-2.03c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 1.95 3.32 1.48.1-.72.4-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.1-2.96 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.1-1.43 3.05-1.14 3.05-1.14.6 1.54.22 2.68.1 2.96.72.78 1.16 1.78 1.16 3 0 4.27-2.6 5.21-5.08 5.49.4.34.76 1.02.76 2.06V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
          </svg>
        </a>
      </nav>

      {mobileOpen && (
        <nav aria-label="Mobile navigation" className={styles.mobileNavigation}>
          <button
            aria-expanded={mobileSections.explore}
            className={styles.mobileSectionButton}
            onClick={() => toggleMobileSection("explore")}
            type="button"
          >
            Explore <Chevron expanded={mobileSections.explore} />
          </button>

          {mobileSections.explore &&
            exploreLinks.map((item) => (
              <Link
                className={styles.mobileLink}
                href={item.href}
                key={item.label}
                onClick={() => setMobileOpen(false)}
              >
                <MenuIcon name={item.icon} />
                <span>{item.label}</span>
              </Link>
            ))}

          <button
            aria-expanded={mobileSections.companies}
            className={styles.mobileSectionButton}
            onClick={() => toggleMobileSection("companies")}
            type="button"
          >
            For companies <Chevron expanded={mobileSections.companies} />
          </button>

          {mobileSections.companies &&
            companyLinks.map((item) => (
              <Link
                className={styles.mobileLink}
                href={item.href}
                key={item.label}
                onClick={() => setMobileOpen(false)}
              >
                <MenuIcon name={item.icon} />
                <span>{item.label}</span>
              </Link>
            ))}

          <Link
            className={styles.mobileProLink}
            href="/pro"
            onClick={() => setMobileOpen(false)}
          >
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <rect
                height="11"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.8"
                width="17"
                x="3.5"
                y="10"
              />
              <path
                d="M7.5 10V7a4.5 4.5 0 0 1 9 0"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
            Unlock <span className={styles.proBadge}>Pro</span>
          </Link>
        </nav>
      )}
    </header>
  );
}