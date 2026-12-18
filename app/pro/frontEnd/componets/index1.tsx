import styles from "../global1.module.css";

const benefits = [
  "An AI code review on every solution you submit",
  "Re-run your review as often as you like while you improve your code",
  "62 premium projects and professional design files",
];

export default function Index1() {
  return (
    <section className={styles.container_index1} aria-labelledby="pro-heading">
      <div className={styles.content}>
        <div className={styles.copy}>
          <h1 className={styles.heading} id="pro-heading">
            Get feedback on every solution with{" "}
            <span className={styles.proBadge}>PRO</span>
          </h1>

          <ul className={styles.benefits}>
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>

          <a className={styles.cta} href="/pro">
            Already sold? Unlock Pro now
          </a>
        </div>

        <div className={styles.visual}>
          <img
            className={styles.illustration}
            src="/proPage_images/pro-hero.avif"
            alt="A preview of premium design projects and code review tools"
          />
        </div>
      </div>
    </section>
  );
}