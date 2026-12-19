// Index6.tsx
"use client";

import { useState } from "react";
import style from "../global3.module.css";

const questions = [
  {
    question: "What does Pro include?",
    answer:
      "Pro includes AI code reviews on your solutions, premium challenges and Figma design files, private solutions, custom solution domains, unlimited solution screenshots, and early access to community solutions. Available features depend on your selected plan.",
  },
  {
    question: "Can I get my employer to pay for my subscription?",
    answer:
      "Yes. You can ask your employer or learning budget administrator whether they can cover your subscription. If you need an invoice or have a billing question, contact the support team.",
  },
  {
    question: "Why are there credits limits on the monthly subscription?",
    answer:
      "Monthly plans have set monthly limits for selected premium resources. The limits reset with your billing cycle. Yearly plans may include higher or unlimited allowances for some features.",
  },
  {
    question: "Do you offer discounts?",
    answer:
      "Discounts may be available depending on your location or current promotion. Any eligible discount will be shown during checkout before you complete your purchase.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Refund eligibility depends on the plan and the circumstances of your purchase. Please contact support with your account and billing details so they can review your request.",
  },
  {
    question: "Can I cancel my subscription any time?",
    answer:
      "Yes. You can cancel your subscription from your account settings. Your Pro access generally remains available until the end of the current paid billing period.",
  },
  {
    question: "Does the subscription auto-renew?",
    answer:
      "Subscriptions renew automatically at the end of each billing period unless you cancel before the renewal date. You can manage or cancel renewal from your account settings.",
  },
  {
    question: "What happens when my subscription expires?",
    answer:
      "When your subscription expires, your account returns to the free plan. Your existing account and public solutions remain, while Pro-only features are no longer available.",
  },
];

export default function Index6() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  function toggleQuestion(index: number) {
    setOpenQuestion((current) => (current === index ? null : index));
  }

  return (
    <main className={style.container_index4}>
      <section className={style.faqSection} aria-labelledby="faq-title">
        <h1 id="faq-title">Frequently Asked Questions</h1>

        <div className={style.faqList}>
          {questions.map((item, index) => {
            const isOpen = openQuestion === index;
            const answerId = `pro-faq-answer-${index}`;

            return (
              <article className={style.faqItem} key={item.question}>
                <h2 className={style.faqQuestionHeading}>
                  <button
                    aria-controls={answerId}
                    aria-expanded={isOpen}
                    className={style.faqQuestion}
                    onClick={() => toggleQuestion(index)}
                    type="button"
                  >
                    <span>{item.question}</span>
                    <span className={style.faqIcon} aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h2>
                <div
                  aria-hidden={!isOpen}
                  className={`${style.faqAnswer} ${isOpen ? style.faqAnswerOpen : ""}`}
                  id={answerId}
                >
                  <div className={style.faqAnswerInner}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className={style.proCta} aria-labelledby="pro-cta-title">
        <span className={style.ctaCorner} aria-hidden="true" />
        <span className={style.ctaWave} aria-hidden="true" />
        <span className={style.ctaDots} aria-hidden="true" />

        <div className={style.proCtaContent}>
          <h2 id="pro-cta-title">Ready to start practicing like a pro?</h2>
          <p>
            Find out what to fix in your next solution, then keep practicing on
            our full library of premium projects.
          </p>
          <a className={style.proCtaButton} href="/pro">
            Unlock Pro now
          </a>
        </div>
      </section>
    </main>
  );
}