import style from "../global1.module.css";

type Feature = {
  title: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  points: {
    title: string;
    text: string;
  }[];
};

const features: Feature[] = [
  {
    title: "Get an AI code review on every solution",
    image: "/proPage_images/pro-why-2.avif",
    imageAlt: "AI code review score and skills profile preview",
    points: [
      {
        title: "Findings linked to your code:",
        text: "See what’s strong and exactly what to fix, with each finding tied to the specific lines in your solution.",
      },
      {
        title: "Scored where it counts:",
        text: "Get a score for your best practices, architecture, accessibility, testing, file organization, commit quality, and README quality, with your challenge brief taken into account, so you can track your progress over time.",
      },
      {
        title: "A review on every submission:",
        text: "Free members get one AI code review a month. With Pro, every solution you submit gets one, and you can re-run it after each round of fixes.",
      },
      {
        title: "Build your skills profile:",
        text: "Every review feeds your skills profile, helping you see your strengths and what to work on next.",
      },
    ],
  },
  {
    title: "Practice on projects that feel like real work",
    image: "/proPage_images/pro-why-1.avif",
    imageAlt: "Premium projects dashboard preview",
    reverse: true,
    points: [
      {
        title: "Work on real-world projects:",
        text: "Premium challenges are multi-page sites, dashboards, and full-stack products. They’re big enough that you have to plan your structure before you write code.",
      },
      {
        title: "Build projects worth showing:",
        text: "You finish each one with a deployed project you can walk another developer through.",
      },
      {
        title: "Explain your work:",
        text: "Write a README covering what you built and why, then a retrospective on what was hard and what you’d do differently. You’ll get practice explaining your own code, which every code review asks of you.",
      },
    ],
  },
  {
    title: "Practice the workflows professional developers use",
    image: "/proPage_images/pro-why-3.avif",
    imageAlt: "Professional design workflow and responsive project preview",
    points: [
      {
        title: "Build to real design files:",
        text: "Get professional design files for every design challenge and build to exact specs: colors, spacing, type, and more.",
      },
      {
        title: "Work from a product spec:",
        text: "Take on product challenges with no design provided. You make the UX decisions and ship a working product, the way modern teams do.",
      },
      {
        title: "Ship to a live URL:",
        text: "You deploy every solution, so you get used to taking a project all the way from brief to live site.",
      },
    ],
  },
];

export default function Index2() {
  return (
    <main className={style.container_index2}>
      <header className={style.proIntro}>
        <h1>Why developers choose Pro</h1>
        <p>
          Pro reviews every solution you submit and shows you what to fix and
          why, so you always know what to work on next.
        </p>
      </header>

      <div className={style.featureList}>
        {features.map((feature) => (
          <section
            className={`${style.feature} ${
              feature.reverse ? style.featureReverse : ""
            }`}
            key={feature.title}
          >
            <div className={style.featureCopy}>
              <h2>{feature.title}</h2>

              <ul>
                {feature.points.map((point) => (
                  <li key={point.title}>
                    <strong className={style.pointTitle}>
                      {point.title}
                    </strong>{" "}
                    {point.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className={style.featureVisual}>
              <img
                src={feature.image}
                alt={feature.imageAlt}
                loading="lazy"
              />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}