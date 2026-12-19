import style from "../global1.module.css";

const benefits = [
  {
    icon: "private",
    title: "Private solutions",
    description:
      "Control what you showcase by making selected solutions private. Hide any work you're not ready to share, so your profile displays only your best and most relevant projects.",
  },
  {
    icon: "unlimited",
    title: "Unlimited solution screenshots",
    description:
      "Perfect your submissions without limits. Compare your work to the original design as often as needed and update your code and screenshots until your solution matches the design.",
  },
  {
    icon: "domain",
    title: "Custom solution domains",
    description:
      "Share your work your way. Make it easy for others to browse your portfolio, learn more about you, and view your other work whenever they review your solutions.",
  },
  {
    icon: "instant",
    title: "Instant access to community solutions",
    description:
      "Learn from others, faster. View community solutions immediately without submitting your own, making it easier to learn new techniques and get unstuck when you need help.",
  },
] as const;

const testimonials = [
  {
    quote:
      "Frontend Mentor’s design files let me build with accuracy, not guesswork. Pro features like private solutions and unlimited screenshots helped me polish my projects, and the premium challenges directly led to interview calls from my applications.",
    name: "Vanza",
    username: "@vanzasetia",
    avatar: "/proPage_images/pro-avatar-vanza.avif",
    avatarAlt: "Vanza",
  },
  {
    quote:
      "Frontend Mentor showed me the true value of practice over theory. The Pro subscription and Figma designs made it easy to refine my work, and unlimited solution screenshots helped me keep tweaking my solutions.",
    name: "Valter",
    username: "@Valvrauu",
    avatar: "/proPage_images/pro-avatar-valter.avif",
    avatarAlt: "Valter",
  },
];

function BenefitIcon({ name }: { name: (typeof benefits)[number]["icon"] }) {
  const common = {
    "aria-hidden": true as const,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 32 32",
  };

  switch (name) {
    case "private":
      return (
        <svg {...common}>
          <path d="M4 4 28 28M13.5 13.5a4 4 0 0 0 5 5" />
          <path d="M9.5 9.5C5.7 12 3.5 16 3.5 16s4.5 8 12.5 8a13 13 0 0 0 5-.9M14 4.2A13 13 0 0 1 28.5 16s-.9 1.7-2.7 3.6" />
          <path d="M12.5 7A13 13 0 0 1 16 6.5c8 0 12.5 9.5 12.5 9.5" />
        </svg>
      );
    case "unlimited":
      return (
        <svg {...common}>
          <path d="M16 16c-3-4-5.2-7-8-7a7 7 0 0 0 0 14c2.8 0 5-3 8-7Zm0 0c3-4 5.2-7 8-7a7 7 0 0 1 0 14c-2.8 0-5-3-8-7Z" />
        </svg>
      );
    case "domain":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="12" />
          <path d="M4.5 12h23M4.5 20h23M16 4c3 3.2 4.5 7.2 4.5 12S19 24.8 16 28M16 4c-3 3.2-4.5 7.2-4.5 12S13 24.8 16 28" />
        </svg>
      );
    case "instant":
      return (
        <svg {...common}>
          <path d="M13 3 6 17h8l-1 12 13-17h-9l2-9z" />
        </svg>
      );
  }
}

export default function Index3() {
  return (
    <main className={style.container_index3}>
      <section className={style.includedSection} aria-labelledby="included-title">
        <h1 id="included-title">Also included with Pro</h1>
        <div className={style.benefitGrid}>
          {benefits.map((benefit) => (
            <article className={style.benefitCard} key={benefit.title}>
              <div className={style.benefitIcon}>
                <BenefitIcon name={benefit.icon} />
              </div>
              <h2>{benefit.title}</h2>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={style.testimonialGrid} aria-label="Member testimonials">
        {testimonials.map((testimonial) => (
          <figure className={style.testimonialCard} key={testimonial.username}>
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <img
                src={testimonial.avatar}
                alt={testimonial.avatarAlt}
                loading="lazy"
              />
              <span className={style.testimonialAuthor}>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.username}</span>
              </span>
              <span className={style.quoteMark} aria-hidden="true">”</span>
            </figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}