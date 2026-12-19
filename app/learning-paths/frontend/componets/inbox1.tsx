import style from "../global1.module.css";

export default function Inbox() {
  return (
    <div className={style.container_index1}>
      <header className={style.learningHeader}>
        <div className={style.learningLabel}>LEARNING PATHS</div>
      </header>

      <main className={style.learningHero}>
        <section className={style.learningCopy}>
          <span className={style.cornerMark} aria-hidden="true" />
          <h1>Learning paths</h1>
          <p>
            Read a short lesson, then practice it on a real project straight
            away. Start with the basics, or jump to accessibility, frameworks,
            or testing.
          </p>
        </section>

        <div className={style.learningArtwork} aria-hidden="true">
          <img
            src="/learning-paths-images/learning-paths-hero.avif"
            alt=""
            className={style.learningHeroImage}
          />
        </div>
      </main>
    </div>
  );
}