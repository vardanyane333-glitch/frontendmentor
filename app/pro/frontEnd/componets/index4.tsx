'use client'

import { useState } from "react";
import style from "../global2.module.css";

type Audience = "individuals" | "teams";
type Billing = "monthly" | "yearly";

const individualFeatures = {
  monthly: [
    "AI code review on every solution",
    "Re-run reviews as often as you like",
    "2 premium challenges/month",
    "5 Figma design files/month",
    "Private solutions",
    "Custom solution domains",
    "View challenge solutions early",
  ],
  yearly: [
    "AI code review on every solution",
    "Re-run reviews as often as you like",
    "Unlimited premium challenges",
    "Unlimited Figma design files",
    "Private solutions",
    "Custom solution domains",
    "View challenge solutions early",
  ],
};

function PriceCard({ billing, audience }: { billing: Billing; audience: Audience }) {
  const yearly = billing === "yearly";
  const isIndividual = audience === "individuals";
  const features = yearly ? individualFeatures.yearly : individualFeatures.monthly;

  return (
    <article className={`${style.priceCard} ${yearly ? style.bestValue : ""}`}>
      {yearly && <div className={style.bestValueLabel}>Best value</div>}
      <div className={style.priceCardBody}>
        <h3>{yearly ? "Yearly" : "Monthly"}</h3>
        {isIndividual ? (
          <>
            <p className={style.oldPrice}>{yearly ? "$10 /month" : "$15 /month"}</p>
            <p className={style.price}>{yearly ? "$5" : "$7.50"}<span> /mo</span></p>
            <p className={style.billingNote}>
              {yearly ? "$60 billed yearly (save 33% vs monthly)" : "Billed monthly"}
            </p>
            <div className={style.discount}>
              <span className={style.countryCode}>AM</span>
              <strong>Country Discount</strong>
              <b>50% off</b>
              <span className={style.applied}>Applied</span>
            </div>
          </>
        ) : (
          <>
            <p className={style.teamPrice}>Custom pricing</p>
            <p className={style.billingNote}>Flexible plans for your team</p>
            <div className={`${style.discount} ${style.teamDiscount}`}>
              <span>Need Pro for multiple developers?</span>
            </div>
          </>
        )}

        <a
          className={style.upgradeButton}
          href={isIndividual ? "/api/login/github" : "/contact"}
        >
          {isIndividual ? "Upgrade now" : "Contact us"}
        </a>

        <ul className={style.planFeatures}>
          {features.map((feature, index) => {
            const emphasized = index < 4;
            return (
              <li className={emphasized ? style.emphasizedFeature : ""} key={feature}>
                <span className={style.checkIcon} aria-hidden="true">✓</span>
                <span>{feature}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}

function FreeProIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M12 2.5 14.2 5l3.3-.1.8 3.2 2.8 1.8-1.2 3.1.7 3.2-3 1.4-1.4 3-3.2-.7-3.1 1.2-1.8-2.8-3.2-.8.1-3.3-2.5-2.2 1.7-2.8-.5-3.3 3.2-.8L9 2.5l3 .9Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 12h6M12 9v6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
    </svg>
  );
}

export default function Index4() {
  const [audience, setAudience] = useState<Audience>("individuals");
  const [billing, setBilling] = useState<Billing>("yearly");

  return (
    <main className={style.container_index4}>
      <section className={style.pricingSection} aria-labelledby="billing-title">
        <h1 id="billing-title">Choose your billing cycle</h1>

        <div className={style.audienceToggle} role="group" aria-label="Choose plan type">
          <button
            type="button"
            aria-pressed={audience === "individuals"}
            className={audience === "individuals" ? style.toggleActive : ""}
            onClick={() => setAudience("individuals")}
          >
            For individuals
          </button>
          <button
            type="button"
            aria-pressed={audience === "teams"}
            className={audience === "teams" ? style.toggleActive : ""}
            onClick={() => setAudience("teams")}
          >
            For teams
          </button>
        </div>

        <div className={style.billingToggle} role="group" aria-label="Billing frequency">
          <button
            type="button"
            aria-pressed={billing === "monthly"}
            className={billing === "monthly" ? style.billingActive : ""}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={billing === "yearly"}
            className={billing === "yearly" ? style.billingActive : ""}
            onClick={() => setBilling("yearly")}
          >
            Yearly
          </button>
        </div>

        <div className={style.priceGrid}>
          <PriceCard billing="monthly" audience={audience} />
          <PriceCard billing="yearly" audience={audience} />
        </div>

        <a className={style.freeProButton} href="/api/login/github">
          <FreeProIcon />
          <span>Get Pro for free</span>
          <FreeProIcon />
        </a>

        <div className={style.paymentMethods} aria-label="Accepted payment methods">
          <span className={style.visa}>VISA</span>
          <span className={style.mastercard}><i />Mastercard</span>
          <span className={style.amex}>AMERICAN<br />EXPRESS</span>
          <span className={style.maestro}><i />Maestro</span>
          <span className={style.paypal}>PayPal</span>
          <span className={style.googlePay}><b>G</b> Pay</span>
        </div>
      </section>
    </main>
  );
}