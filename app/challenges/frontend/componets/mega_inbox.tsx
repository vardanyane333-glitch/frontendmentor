"use client"

import { FC, useEffect, useState } from "react";
import { GrFormRefresh } from "react-icons/gr";
import style from "../style/mega_inbox.module.css";

const SKELETON_COUNT = 6;
const LOADING_DURATION = 2000;

const SectionBox: FC = () => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!loading) return;

    const timer = window.setTimeout(() => {
      setLoading(false);
    }, LOADING_DURATION);

    return () => window.clearTimeout(timer);
  }, [loading]);

  const handleRetry = () => {
    setLoading(true);
  };

  if (loading) {
    return (
      <section className={style.page} aria-busy="true">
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
    <section className={style.page} aria-labelledby="empty-title">
      <div className={style.emptyState}>
        <div className={style.icon} aria-hidden="true">
          <GrFormRefresh />
        </div>

        <h2 id="empty-title" className={style.title}>
          We can’t find any challenges
        </h2>

        <p className={style.description}>
          Try again, or change your search and filters to find challenges.
        </p>

        <button
          className={style.retryButton}
          type="button"
          onClick={handleRetry}
        >
          <span>Try again</span>
          <GrFormRefresh className={style.buttonIcon} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};

export default SectionBox;