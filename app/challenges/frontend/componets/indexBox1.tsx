"use client";

import { FC, useEffect, useState } from "react";
import { GrFormRefresh } from "react-icons/gr";
import style from "../style/indexBox1.module.css";

const SKELETON_COUNT = 6;
const LOADING_DURATION = 2000;

const SectionBox: FC = () => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!loading) return;

    const timer = window.setTimeout(() => setLoading(false), LOADING_DURATION);
    return () => window.clearTimeout(timer);
  }, [loading]);

  if (loading) {
    return (
      <section className={style.challengeState} aria-busy="true">
        <div
          className={style.skeletonGrid}
          role="status"
          aria-label="Loading challenges"
        >
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <article
              className={style.skeletonCard}
              key={index}
              aria-hidden="true"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className={style.skeletonPreview}>
                <div
                  className={`${style.skeletonBlock} ${style.skeletonImage}`}
                />

                <div className={style.skeletonBadges}>
                  <div
                    className={`${style.skeletonBlock} ${style.skeletonBadge}`}
                  />
                  <div
                    className={`${style.skeletonBlock} ${style.skeletonBadge} ${style.productBadge}`}
                  />
                </div>
              </div>

              <div className={style.skeletonContent}>
                <div
                  className={`${style.skeletonBlock} ${style.skeletonTitle}`}
                />

                <div className={style.skeletonMeta}>
                  <div
                    className={`${style.skeletonBlock} ${style.skeletonTag}`}
                  />
                  <div
                    className={`${style.skeletonBlock} ${style.skeletonTag} ${style.tagShort}`}
                  />
                  <div
                    className={`${style.skeletonBlock} ${style.skeletonTag} ${style.tagSmall}`}
                  />
                  <div
                    className={`${style.skeletonBlock} ${style.skeletonGuru}`}
                  />
                </div>

                <div className={style.skeletonDescription}>
                  <div
                    className={`${style.skeletonBlock} ${style.descriptionLine}`}
                  />
                  <div
                    className={`${style.skeletonBlock} ${style.descriptionLine}`}
                  />
                  <div
                    className={`${style.skeletonBlock} ${style.descriptionLine} ${style.descriptionShort}`}
                  />
                  <div
                    className={`${style.skeletonBlock} ${style.descriptionLine} ${style.descriptionLast}`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={style.challengeState} aria-labelledby="empty-title">
      <div className={style.emptyState}>
        <div className={style.emptyIcon} aria-hidden="true">
          <GrFormRefresh />
        </div>

        <h2 id="empty-title" className={style.emptyTitle}>
          We can’t find any challenges
        </h2>

        <p className={style.emptyDescription}>
          Try again, or change your search and filters to find challenges.
        </p>

        <button
          className={style.retryButton}
          type="button"
          onClick={() => setLoading(true)}
        >
          <span>Try again</span>
          <GrFormRefresh className={style.retryIcon} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

const IndexBox1: FC = () => {
  return (
    <div className={style.container_indexbox1}>
      <header className={style.header}>
        <div className={style.headerTitle}>CHALLENGES</div>
      </header>

      <main className={style.content}>
        <section className={style.upgradeBanner}>
          <div className={style.benefits}>
            <h1>Unlock full access</h1>

            <ul>
              <li>AI code review on every solution</li>
              <li>Re-run reviews as often as you like</li>
              <li>Premium projects and Figma design files</li>
              <li>And more!</li>
            </ul>
          </div>

          <div className={style.upgradeActions}>
            <button className={style.upgradeButton} type="button">
              UPGRADE NOW
            </button>
            <p>
              Work in a team?{" "}
              <a href="#upgrade-team">Upgrade your team to Pro</a>
            </p>
          </div>
        </section>

        <section className={style.challengeToolbar} aria-label="Challenge tools">
          <label className={style.searchBox}>
            <span className={style.visuallyHidden}>Search challenges</span>
            <input type="search" placeholder="Search challenges..." />
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </label>

          <div className={style.toolbarActions}>
            <button className={style.filterButton} type="button">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h18l-7 8v7l-4 2v-9L3 4Z" />
              </svg>
              Filter
            </button>

            <label className={style.sortBox}>
              <span className={style.visuallyHidden}>Sort challenges</span>
              <select defaultValue="newest">
                <option value="newest">Newest to oldest</option>
                <option value="oldest">Oldest to newest</option>
                <option value="easiest">Easiest to hardest</option>
                <option value="hardest">Hardest to easiest</option>
              </select>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </label>
          </div>
        </section>

        <div className={style.resultsInfo}>
          <p>Showing 134 of 0 challenges</p>
          <p>
            Not sure where to start?{" "}
            <a href="#learning-paths">Try our learning paths</a>
          </p>
        </div>

        <SectionBox />
      </main>
    </div>
  );
};

export default IndexBox1;