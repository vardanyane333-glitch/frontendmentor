"use client";

import { FC, useState } from "react";
import style from "../global1.module.css";

const solutions = [
  {
    title: "Responsive QR code component using HTML and CSS",
    tag: "html css",
    name: "Nika Tadeo",
    initials: "NT",
    score: 20,
    time: "2 hours ago",
    description:
      "I’d appreciate feedback on the whole project, especially whether the layout, spacing, responsiveness, and HTML are right.",
    comments: 3,
    likes: 4,
    kind: "qr",
  },
  {
    title: "Social links profile card",
    tag: "css",
    name: "Mika Vade",
    initials: "MV",
    score: 20,
    time: "3 hours ago",
    description:
      "Improving responsive design and writing cleaner, more maintainable CSS.",
    comments: 0,
    likes: 0,
    kind: "social",
  },
  {
    title: "CSS grid, stylesheet link",
    tag: "css",
    name: "Isaac Udo",
    initials: "IU",
    score: 10,
    time: "3 hours ago",
    description: "none",
    comments: 0,
    likes: 0,
    kind: "grid",
  },
  {
    title: "Responsive Product Preview Card using CSS Grid",
    tag: "accessibility",
    name: "sophia ahmed",
    initials: "SA",
    score: 56,
    time: "4 hours ago",
    description:
      "I would appreciate feedback on my CSS structure, responsive design, accessibility and how cleanly my...",
    comments: 0,
    likes: 1,
    kind: "product",
  },
  {
    title: "QR component",
    tag: "html css",
    name: "isabella",
    initials: "IS",
    score: 10,
    time: "4 hours ago",
    description: "En cualquier duda, házmelo saber.",
    comments: 0,
    likes: 2,
    kind: "qr",
  },
  {
    title: "Chat app CSS illustration",
    tag: "accessibility",
    name: "Rob",
    initials: "RB",
    score: 315,
    time: "5 hours ago",
    description:
      "I would love feedback on the responsiveness of the decorative background shapes across different...",
    comments: 0,
    likes: 2,
    kind: "chat",
  },
  {
    title: "Clipboard Landing Page Master (24th)",
    tag: "html css",
    name: "Martina",
    initials: "MA",
    score: 24,
    time: "6 hours ago",
    description: "What do you think about my solution?",
    comments: 0,
    likes: 2,
    kind: "landing",
  },
  {
    title: "Social proof section using React, TypeScript and Tailwind CSS",
    tag: "react typescript",
    name: "Rook",
    initials: "RK",
    score: 140,
    time: "6 hours ago",
    description:
      "Is the responsive behavior between 375px and 1440px solid, especially around the...",
    comments: 0,
    likes: 2,
    kind: "proof",
  },
  {
    title: "I used the CSS display:flex property, percentage and span.",
    tag: "html css",
    name: "Princess Zara",
    initials: "PZ",
    score: 20,
    time: "7 hours ago",
    description: "I’d like to do better at writing a README.md file.",
    comments: 0,
    likes: 2,
    kind: "flex",
  },
  {
    title: "Blog Preview Card using CSS Variables and Flexbox",
    tag: "html css",
    name: "Stuart Abel",
    initials: "SA",
    score: 20,
    time: "8 hours ago",
    description: "It would mostly be the sizing. How to determine things like width and what to use to make it more responsive.",
    comments: 1,
    likes: 1,
    kind: "blog",
  },
  {
    title: "Space Tourism Website",
    tag: "html css",
    name: "Jessica Kiah",
    initials: "JK",
    score: 14,
    time: "9 hours ago",
    description: "I think I need some time off, thank you very much!",
    comments: 1,
    likes: 2,
    kind: "space",
  },
  {
    title: "Recipe page",
    tag: "html css",
    name: "Mika Vade",
    initials: "MV",
    score: 20,
    time: "10 hours ago",
    description: "I’d appreciate feedback on my typography, CSS structure, responsive design, and overall code quality.",
    comments: 0,
    likes: 2,
    kind: "recipe",
  },
];

const INITIAL_COUNT = 9;

const IndexOp1: FC = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  return (
    <div className={style.continers}>
      <main className={style.main} id="solutions">
        <div className={style.pageHeading}>
          <span className={style.headingLabel}>SOLUTIONS</span>
            <nav className={style.topNav} aria-label="Main navigation">
                <a className={style.activeNav} href="#solutions">
                    Solutions
                </a>
                <a href="#tags">Tags</a>
                <a href="#wall-of-fame">Wall of Fame</a>
            </nav>
        </div>

        <div className={style.tabs} role="tablist" aria-label="Solution filters">
          <button
            className={`${style.tab} ${style.activeTab}`}
            type="button"
            role="tab"
            aria-selected="true"
          >
            Feedback requested
          </button>
          <button
            className={style.tab}
            type="button"
            role="tab"
            aria-selected="false"
          >
            All solutions
          </button>
        </div>

        <section className={style.solutionGrid} aria-label="Solutions">
          {solutions.slice(0, visibleCount).map((solution, index) => (
            <article className={style.solutionCard} key={`${solution.title}-${index}`}>
              <div className={style.cardPreview} data-kind={solution.kind}>
                <div className={style.previewWindow}>
                  <div className={style.previewTopbar}>
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className={style.previewBody}>
                    <div className={style.previewSidebar}>
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className={style.previewMain}>
                      <i className={style.previewHeading} />
                      <i className={style.previewText} />
                      <i className={style.previewTextShort} />
                      <div className={style.previewPanel}>
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={style.cardBody}>
                <h2 className={style.cardTitle}>{solution.title}</h2>

                <a className={style.cardTag} href="#tags">
                  {solution.tag}
                </a>

                <div className={style.author}>
                  <span className={style.avatar}>{solution.initials}</span>
                  <span className={style.authorInfo}>
                    <span className={style.authorName}>
                      {solution.name} · {solution.score}
                    </span>
                    <span className={style.submitted}>
                      Submitted about {solution.time}
                    </span>
                  </span>
                </div>

                <p className={style.cardDescription}>{solution.description}</p>

                <div className={style.cardFooter}>
                  <span>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 3.5h10v7H8l-3 2v-2H3z" />
                    </svg>
                    {solution.comments} comments
                  </span>
                  <span>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M8 13s-5-3-5-6.2A2.8 2.8 0 0 1 8 5a2.8 2.8 0 0 1 5 1.8C13 10 8 13 8 13Z" />
                    </svg>
                    {solution.likes} likes
                  </span>
                  <button
                    className={style.bookmark}
                    type="button"
                    aria-label={`Bookmark ${solution.title}`}
                  >
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4 2.5h8v11l-4-2.7-4 2.7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        {visibleCount < solutions.length && (
          <button
            className={style.loadMore}
            type="button"
            onClick={() =>
              setVisibleCount((count) =>
                Math.min(count + 3, solutions.length),
              )
            }
          >
            Load more
          </button>
        )}

        <aside className={style.discordBanner}>
          <div className={style.discordIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M19.7 5.2A18 18 0 0 0 15.3 4l-.5 1a16 16 0 0 0-5.6 0l-.5-1a18 18 0 0 0-4.4 1.2C1.5 9.4.8 13.5 1.2 17.6a18 18 0 0 0 5.4 2.7l1.2-2a11 11 0 0 1-1.9-.9l.5-.4c3.7 1.7 7.7 1.7 11.3 0l.5.4a11 11 0 0 1-1.9.9l1.2 2a18 18 0 0 0 5.4-2.7c.5-4.8-.8-8.8-3.2-12.4ZM8.7 14.8c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
            </svg>
          </div>
          <p className={style.discordEyebrow}>JOIN OUR DISCORD COMMUNITY</p>
          <h2>Join thousands of Frontend Mentor community members</h2>
          <p className={style.discordText}>
            Share your work, get feedback, and chat with other developers.
          </p>
          <a className={style.discordButton} href="#discord">
            Join our Discord
          </a>
        </aside>
      </main>
    </div>
  );
};

export default IndexOp1;