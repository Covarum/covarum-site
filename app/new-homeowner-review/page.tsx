import BookingLink from "../_components/booking-link";
import SiteHeader from "../_components/site-header";
import { pageMetadata } from "../_lib/search";
import { INTRO_CALL_URL } from "../ctaLinks";
import styles from "./page.module.css";

const reviewUrl = process.env.NEXT_PUBLIC_HOMEOWNER_BOOKING_URL || INTRO_CALL_URL;
const dedicatedBooking = Boolean(process.env.NEXT_PUBLIC_HOMEOWNER_BOOKING_URL);

export const metadata = pageMetadata(
  "New Homeowner Financial Protection Review | Covarum",
  "A complimentary 20-minute conversation about protecting your new home, household income and the people who depend on you. Serving New Jersey and Pennsylvania.",
  "/new-homeowner-review",
);

const topics = [
  ["Your mortgage", "Think through what it would take to keep your home if an income were unexpectedly lost."],
  ["Income and family", "Consider the household obligations and people who depend on your income."],
  ["Coverage you already have", "Review personal and employer-provided life insurance, including whether it still fits your responsibilities."],
  ["Your next steps", "Identify any questions or protection gaps worth exploring, without an obligation to apply for coverage."],
];

function Book() {
  return <BookingLink base={reviewUrl} topic="homeowner-review" className={styles.cta}>Schedule your complimentary review <span aria-hidden="true">→</span></BookingLink>;
}

export default function HomeownerReview() {
  return (
    <main className="site-shell">
      <SiteHeader current="/new-homeowner-review" />
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <p className={styles.kicker}>COVARUM · NEW HOMEOWNER REVIEW</p>
            <h1>You bought the home.<br /><em>Now protect the life you&apos;re building.</em></h1>
            <p className={styles.lead}>A new mortgage changes your financial responsibilities. Take 20 minutes to understand how your existing protection measures up and what you may want to consider next.</p>
            <Book />
            <p className={styles.note}>Complimentary. No obligation to purchase. {dedicatedBooking ? "20-minute appointment." : "A 30-minute slot is reserved for your 20-minute review."}</p>
          </div>
          <aside className={styles.heroCard}>
            <p className={styles.overline}>A conversation about your new home</p>
            <h2>What if life doesn&apos;t go according to plan?</h2>
            <p>Would your household have the resources to manage the mortgage, everyday expenses and other financial commitments?</p>
            <div className={styles.rule} />
            <ul className={styles.checks}>
              <li>Financial protection after closing</li>
              <li>Existing life insurance and work benefits</li>
              <li>Clear, practical next steps</li>
            </ul>
            <p className={styles.small}>Optional life insurance discussion; not mortgage insurance, homeowners insurance, or a lender requirement.</p>
          </aside>
        </div>
      </section>
      <section className={styles.content} aria-labelledby="review-topics">
        <p className={styles.overline}>During your review</p>
        <h2 id="review-topics">Four questions worth asking.</h2>
        <div className={styles.topics}>
          {topics.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>
      <section className={styles.about} aria-labelledby="meet-tara">
        <div className={styles.portrait}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/tara-wallace-headshot_v2.webp" alt="Tara Wallace, founder of Covarum" width={400} height={460} />
        </div>
        <div>
          <p className={styles.overline}>Your review with Tara</p>
          <h2 id="meet-tara">Clarity over complexity.</h2>
          <p>I&apos;m Tara Wallace, founder of Covarum. I help individuals and families understand their options for financial protection. My goal is to make this conversation straightforward, personal, and useful, regardless of whether you decide to explore coverage.</p>
          <p className={styles.note}>Serving New Jersey and Pennsylvania. Please do not send sensitive financial or health details through email or text.</p>
          <Book />
        </div>
      </section>
      <section className={styles.partner} aria-labelledby="partner-info">
        <div>
          <p className={styles.overline}>For real estate and mortgage professionals</p>
          <h2 id="partner-info">A useful resource to share after closing.</h2>
          <p>Give buyers an optional financial protection conversation beyond the transaction. Contact Tara to request the homeowner handout or a referral-specific sharing link for your team. Buyers choose whether to contact Covarum directly; please don&apos;t share their confidential information.</p>
        </div>
        <a className={styles.secondary} href="mailto:tara@covarum.com?subject=New%20Homeowner%20Review%20Partner%20Kit">Request the partner kit →</a>
      </section>
      <footer className={styles.footer}>
        <p>Covarum LLC · Financial planning, built differently.</p>
        <p>Insurance is optional and subject to eligibility, underwriting, policy terms and state availability. Covarum is not affiliated with your mortgage lender or real estate agent. This review is informational; no coverage takes effect unless approved and issued by an insurer.</p>
        <a href="/solutions/mortgage-protection">Learn about mortgage protection</a> <span aria-hidden="true"> · </span><a href="/contact">Contact Covarum</a>
      </footer>
    </main>
  );
}
