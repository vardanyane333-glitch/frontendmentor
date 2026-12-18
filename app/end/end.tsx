"use client"

import type { FormEvent } from "react";
import style from "./endStyle.module.css";
import { FaDiscord, FaFacebookF, FaLinkedin } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const footerGroups = [
  {
    title: "Frontend Mentor",
    links: [
      { label: "Unlock Pro", href: "/pro" },
      { label: "Contact us", href: "/contact" },
      { label: "FAQs", href: "/faq" },
      { label: "Become a partner", href: "/partners" },
      { label: "Use cases", href: "/use-cases" },
      { label: "Technologies", href: "/technologies" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Learning paths", href: "/learning-paths" },
      { label: "Challenges", href: "/challenges" },
      { label: "Solutions", href: "/solutions" },
      { label: "Articles", href: "/articles" },
      { label: "Guides", href: "/guides" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Discord", href: "https://discord.com/" },
      { label: "Guidelines", href: "/community-guidelines" },
    ],
  },
  {
    title: "For companies",
    links: [
      { label: "Hire developers", href: "/hire-developers" },
      { label: "Train developers", href: "/train-developers" },
    ],
  },
];

const legalLinks = [
  { label: "Terms", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "License", href: "/license" },
];

export default function End() {
  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Կցիր բաժանորդագրության API-ն այստեղ։
  }

  return (
    <footer className={style.footer}>
      <div className={style.footerContent}>
        <div className={style.topRow}>
          <a className={style.logo} href="/" aria-label="Frontend Mentor home">
            <img
              src="https://www.frontendmentor.io/images/logo-desktop.svg"
              alt="Frontend Mentor"
            />
          </a>

          <nav className={style.socialLinks} aria-label="Social media">
            <a
              href="https://discord.com/"
              aria-label="Discord"
              target="_blank"
              rel="noreferrer"
            >
              <FaDiscord />
            </a>
            <a
              href="https://x.com/"
              aria-label="X"
              target="_blank"
              rel="noreferrer"
            >
              <BsTwitterX />
            </a>
            <a
              href="https://www.linkedin.com/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.facebook.com/"
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebookF />
            </a>
          </nav>
        </div>

        <div className={style.mainContent}>
          <section className={style.subscribeSection}>
            <h2>Stay up to date</h2>
            <p>
              with new challenges, featured solutions, selected articles, and
              our latest news
            </p>

            <form className={style.subscribeForm} onSubmit={handleSubscribe}>
              <label className={style.visuallyHidden} htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                placeholder="email@example.com"
                autoComplete="email"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </section>

          <nav className={style.footerNavigation} aria-label="Footer navigation">
            {footerGroups.map((group) => (
              <div className={style.linkGroup} key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <div className={style.bottomBar}>
        <p>© Frontend Mentor 2019 - 2026</p>
        <nav className={style.legalLinks} aria-label="Legal">
          {legalLinks.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}