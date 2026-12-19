// Index5.tsx
import style from "../global2.module.css";

const testimonials = [
  {
    quote:
      "Frontend Mentor gave me portfolio-ready projects and real-world experience that set me apart in interviews. The supportive community and premium challenges directly helped me land my first developer job.",
    name: "Emmillie",
    username: "@ernestabillo",
    avatar: "/proPage_images/pro-avatar-emmilie.avif"
  },
  {
    quote:
      "Frontend Mentor’s projects helped me build real-world coding skills and land my first programming job. Upgrading to Pro was worth it for the premium challenges, and the supportive community made learning even more rewarding.",
    name: "Kent",
    username: "@12Kentos",
    avatar: "/proPage_images/pro-avatar-kent.avif",
  },
  {
    quote:
      "Having access to the Figma files with PRO saves time and ensures your project aligns nicely with the design. Instead of guessing font sizes and spacing from images, the Figma file provides precise details. It’s truly worth it!",
    name: "George",
    username: "@Iatoyan",
    avatar: "/proPage_images/pro-avatar-george.avif",
  },
  {
    quote:
      "The premium challenges allow me to test my skills by building more complex websites. I strongly recommend using Frontend Mentor challenges to build your portfolio.",
    name: "Jakub",
    username: "@jakubfiglak",
    avatar: "/proPage_images/pro-avatar-jakub.avif",
  },
];

export default function Index5() {
  return (
    <main className={style.container_index5}>
      <section className={style.testimonialGrid5} aria-label="Member testimonials">
        {testimonials.slice(0, 2).map((testimonial) => (
          <figure className={style.testimonialCard5} key={testimonial.username}>
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <img src={testimonial.avatar} alt={testimonial.name} loading="lazy" />
              <span className={style.authorInfo5}>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.username}</span>
              </span>
              <span className={style.quoteMark5} aria-hidden="true">”</span>
            </figcaption>
          </figure>
        ))}
      </section>

      <section className={style.businessSection5} aria-labelledby="business-title">
        <div className={style.businessImages5}>
          <img
            className={style.forestImage5}
            src="/proPage_images/pro-ecologi.avif"
            alt="Sunlight shining through a forest"
            loading="lazy"
          />
          <img
            style={{background: "#bdd8e8", padding: 15, marginTop: 10}}
            className={style.ecologiLogo5}
            src="https://api.ecologi.com/badges/trees/5f8c344d7109dc001c37d563?black=true&treeOnly=true"
            alt="Ecologi — 42k trees"
            loading="lazy"
          />
        </div>
        <div className={style.businessCopy5}>
          <h2 id="business-title">We believe in business for good</h2>
          <p>
            We strongly believe businesses should use their position to do good
            in the world. For one of our initiatives, we’ve partnered with
            Ecologi so that for every new and renewed subscription, trees are
            planted. We also fund climate-positive projects.
          </p>
        </div>
      </section>

      <section className={style.testimonialGrid5} aria-label="More member testimonials">
        {testimonials.slice(2).map((testimonial) => (
          <figure className={style.testimonialCard5} key={testimonial.username}>
            <blockquote>“{testimonial.quote}”</blockquote>
            <figcaption>
              <img src={testimonial.avatar} alt={testimonial.name} loading="lazy" />
              <span className={style.authorInfo5}>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.username}</span>
              </span>
              <span className={style.quoteMark5} aria-hidden="true">”</span>
            </figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}