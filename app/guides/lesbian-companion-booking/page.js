import Link from "next/link";

const SITE_URL = "https://www.safecompanion.in";

export const metadata = {
  title: "Lesbian & Queer Women’s Companion Booking Guide in India",
  description:
    "A practical guide for adult women considering female companionship: questions to ask about availability, price, boundaries, privacy, and booking terms.",
  keywords: [
    "lesbian companion booking guide India",
    "female companion for women booking guide",
    "queer women companion service information",
  ],
  alternates: { canonical: "/guides/lesbian-companion-booking" },
  openGraph: {
    title: "Lesbian & Queer Women’s Companion Booking Guide",
    description:
      "Practical booking questions about availability, cost, boundaries, and privacy for women seeking female companionship.",
    url: `${SITE_URL}/guides/lesbian-companion-booking`,
    type: "article",
  },
};

export default function LesbianCompanionBookingGuide() {
  return (
    <main className="page-shell loaded">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link href="/">Home</Link> <span>›</span>{" "}
        <Link href="/services">Services</Link> <span>›</span>{" "}
        <span>Women’s Booking Guide</span>
      </nav>

      <article>
        <section className="hero">
          <p className="eyebrow">Information for adults</p>
          <h1>A Practical Companion Booking Guide for Lesbian and Queer Women</h1>
          <p className="hero-copy">
            This guide is separate from our{" "}
            <Link href="/services/lesbian-companion-service">
              female-for-female companion listing
            </Link>
            . It offers a checklist for discussing a booking clearly; it does
            not guarantee a profile, location, or availability.
          </p>
        </section>

        <section className="section">
          <h2>You do not have to disclose your identity</h2>
          <p>
            When enquiring about female companionship, share only the
            information needed to discuss your request. You can ask about
            profile availability and the type of companionship offered without
            sharing your sexual orientation, personal history, or workplace.
            Review the site’s{" "}
            <Link href="/privacy">privacy policy</Link> before submitting
            personal information.
          </p>
        </section>

        <section className="section alt">
          <h2>Questions to settle before confirming</h2>
          <ul className="feature-list">
            <li>Is a companion available in your city on the requested date?</li>
            <li>What activities and duration are included in the booking?</li>
            <li>What is the full price, including any travel or venue costs?</li>
            <li>What are the cancellation, late-arrival, and rescheduling terms?</li>
            <li>Where will you meet, and how can either person change plans?</li>
          </ul>
          <p>
            Ask for clear answers in writing. If the details change or do not
            feel right, pause the booking. Consent and personal boundaries
            should be respected throughout; a booking does not imply consent
            to anything beyond what everyone freely agrees to.
          </p>
        </section>

        <section className="section">
          <h2>Protect your information and payment details</h2>
          <p>
            Use contact details published on this website and independently
            confirm who you are speaking with. Never share a password,
            one-time passcode, card PIN, or UPI PIN. Do not pay an unexpected
            fee until you understand what it covers and have confirmed the
            terms. Avoid sending identity documents or intimate images unless
            you have a clear, necessary reason and trust the recipient.
          </p>
          <p>
            For a consumer grievance, the Government of India’s{" "}
            <a
              href="https://consumerhelpline.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              National Consumer Helpline
            </a>{" "}
            provides grievance registration and tracking. To report an online
            cybercrime, use the{" "}
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              National Cyber Crime Reporting Portal
            </a>
            . These are independent government resources, not endorsements.
          </p>
        </section>

        <section className="section alt">
          <h2>Related pages</h2>
          <ul className="feature-list">
            <li>
              <Link href="/services/lesbian-companion-service">
                Female-for-female companion service details
              </Link>
            </li>
            <li>
              <Link href="/services/female-companion-service">
                Female companion enquiries for adults
              </Link>
            </li>
            <li>
              <Link href="/city">Browse city information</Link>
            </li>
            <li>
              <Link href="/contact">Contact Safe Companion India</Link>
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
