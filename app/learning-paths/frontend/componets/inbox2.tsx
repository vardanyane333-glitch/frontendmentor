import style from "../global2.module.css";

const courses = [
  {
    level: "BASICS",
    levelStyle: "basics",
    title: "Getting started on Frontend Mentor",
    description:
      "These projects will help you find your feet on the Frontend Mentor platform and give you experience working with design and building small projects.",
    art: "gettingStarted",
    artTitle: "Getting Started on Frontend Mentor",
    artLabel: "01",
  },
  {
    level: "BASICS",
    levelStyle: "basics",
    title: "Building responsive layouts",
    description:
      "Every page you build has to work on phones, tablets, and wide screens. Learn the techniques that make layouts adapt to different screen sizes.",
    art: "responsive",
    artTitle: "Building Responsive Layouts",
    artLabel: "CSS",
  },
  {
    level: "JUNIOR",
    levelStyle: "junior",
    title: "JavaScript fundamentals",
    description:
      "Learn how to make a page respond when someone clicks, types, or submits a form. Build a strong foundation in JavaScript.",
    art: "javascript",
    artTitle: "JavaScript Fundamentals",
    artLabel: "JS",
  },
  {
    level: "JUNIOR",
    levelStyle: "junior",
    title: "Introduction to web accessibility",
    description:
      "Some people browse with a keyboard, a screen reader, or a zoomed-in screen. Learn how to make your websites work for everyone.",
    art: "accessibility",
    artTitle: "Introduction to Web Accessibility",
    artLabel: "A11Y",
  },
  {
    level: "INTERMEDIATE",
    levelStyle: "intermediate",
    title: "Advanced CSS techniques",
    description:
      "As a project grows, its CSS gets harder to change. Explore modern techniques for building flexible, maintainable interfaces.",
    art: "advancedCss",
    artTitle: "Advanced CSS Techniques",
    artLabel: "CSS",
  },
  {
    level: "ADVANCED",
    levelStyle: "advanced",
    title: "JavaScript frameworks and libraries",
    description:
      "Frameworks like React help you build complex apps. Learn the core concepts and put them into practice.",
    art: "frameworks",
    artTitle: "JavaScript Frameworks & Libraries",
    artLabel: "JS",
  },
  {
    level: "ADVANCED",
    levelStyle: "advanced",
    title: "Introduction to front-end testing",
    description:
      "Test your code to make sure it works after changes. Learn the basics of writing and running front-end tests.",
    art: "testing",
    artTitle: "Introduction to Front-end Testing",
    artLabel: "✓",
  },
  {
    level: "ADVANCED",
    levelStyle: "advanced",
    title: "Getting job ready",
    description:
      "Bring your skills together, polish your portfolio, and get ready to apply for your first front-end role.",
    art: "jobReady",
    artTitle: "Getting Job Ready",
    artLabel: "✦",
  },
];

export default function Inbox2() {
  return (
    <main className={style.container_index2}>
      <section className={style.courseList} aria-label="Learning paths">
        {courses.map((course) => (
          <article className={style.courseCard} key={course.title}>
            <div className={style.courseInfo}>
              <div className={style.courseLevel}>
                <span
                  className={`${style.levelDot} ${style[course.levelStyle]}`}
                />
                {course.level}
              </div>

              <h2 className={style.courseTitle}>{course.title}</h2>
              <p className={style.courseDescription}>{course.description}</p>
            </div>

            <div
              className={`${style.courseArt} ${style[course.art]}`}
              aria-hidden="true"
            >
              <span className={style.artLabel}>{course.artLabel}</span>
              <span className={style.artTitle}>{course.artTitle}</span>
              <span className={style.artShape} />
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}