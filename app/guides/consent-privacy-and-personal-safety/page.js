import Link from "next/link";

const SITE_URL = "https://www.safecompanion.in";
const pageUrl = `${SITE_URL}/guides/consent-privacy-and-personal-safety`;

export const metadata = {
  title: "Adult Consent, Privacy & Personal Safety Guide | Safe Companion India",
  description:
    "A practical, non-explicit guide for adults covering freely given consent, personal boundaries, privacy, safer meetups, scam awareness and sexual-health resources in India.",
  alternates: { canonical: "/guides/consent-privacy-and-personal-safety" },
  openGraph: {
    title: "Adult Consent, Privacy & Personal Safety Guide",
    description:
      "Understand consent, boundaries, privacy and practical personal-safety steps for adults.",
    url: pageUrl,
    type: "article",
  },
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "Consent must be freely given",
    paragraphs: [
      "Consent is a clear, voluntary and informed agreement between adults. It must not be obtained through pressure, threats, manipulation, intoxication or deception.",
      "A person can change their mind or withdraw consent at any time. Silence, a previous agreement, a relationship, a payment or simply being present does not mean consent has been given.",
    ],
  },
  {
    title: "Discuss boundaries before meeting",
    paragraphs: [
      "Talk openly about expectations, personal limits, timing, venue and communication. Be specific, listen carefully and respect a no without arguing or repeatedly asking.",
      "Do not assume that agreeing to one activity means agreeing to something else. Check in when plans or circumstances change.",
    ],
  },
  {
    title: "Protect personal information",
    paragraphs: [
      "Share only the information needed to coordinate a meeting. Avoid sending identity documents, financial credentials, one-time passwords, private images or live-location details to people you do not know and trust.",
      "Review app privacy settings, use strong unique passwords and be cautious of requests to move conversations to unfamiliar links or install unknown applications.",
    ],
  },
  {
    title: "Choose safer meeting arrangements",
    paragraphs: [
      "If meeting someone new, consider a public place first, arrange your own transport and tell a trusted person where you expect to be and when you plan to check in.",
      "Keep your phone charged, maintain control of your belongings and leave if you feel uncomfortable. Do not rely on another person for your only way home.",
    ],
  },
  {
    title: "Recognise scams and coercive behaviour",
    paragraphs: [
      "Be cautious of demands for urgent advance payments, repeated extra fees, threats to expose private information, requests for OTPs or banking details, and claims that you must act immediately.",
      "Keep relevant messages and transaction records if you experience fraud or threats. Contact your bank or payment provider promptly for payment issues and report cybercrime through official government channels.",
    ],
  },
  {
    title: "Sexual health and professional support",
    paragraphs: [
      "For questions about contraception, sexually transmitted infections, testing, vaccination or symptoms, use reliable public-health information and speak with a qualified healthcare professional. This page is general information, not medical advice.",
      "If you feel unsafe or are facing coercion, seek help from someone you trust or an appropriate local support service. In an immediate emergency in India, call 112.",
    ],
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Adult Consent, Privacy & Personal Safety Guide",
  description:
    "A non-explicit guide to consent, boundaries, privacy, safer meetups, scam awareness and sexual-health resources for adults.",
  mainEntityOfPage: pageUrl,
  author: { "@type": "Organization", name: "Safe Companion India Editorial" },
  publisher: { "@type": "Organization", name: "Safe Companion India", url: SITE_URL },
  inLanguage: "en-IN",
  isAccessibleForFree: true,
};

export default function ConsentPrivacySafetyGuide() {
  return (
    <main className="page-shell loaded">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link href="/">Home</Link> <span>›</span> <Link href="/guides">Guides</Link>{" "}
        <span>›</span> <span>Consent, Privacy &amp; Safety</span>
      </nav>

      <article className="section">
        <p className="eyebrow">Adult wellbeing · Safety information · 18+</p>
        <h1>Consent, Privacy &amp; Personal Safety: A Practical Guide for Adults</h1>
        <p className="hero-copy">
          Clear, respectful communication and practical safety planning matter in every
          adult interaction. This educational guide covers consent, boundaries, privacy,
          safer meetups and where to find help. It does not promote or arrange sexual
          services.
        </p>
        <p><strong>Audience:</strong> Adults aged 18 and over. The information below is
          general guidance and is not a substitute for legal, medical or emergency advice.</p>

        {sections.map((section) => (
          <section className="section" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}

        <section className="section">
          <h2>Quick personal-safety checklist</h2>
          <ul>
            <li>Confirm that everyone involved is an adult and participation is voluntary.</li>
            <li>Discuss expectations and boundaries clearly before meeting.</li>
            <li>Do not share OTPs, passwords, banking details or unnecessary identity documents.</li>
            <li>Tell a trusted person your plans and arrange independent transport.</li>
            <li>Leave or seek help if you feel pressured, threatened or unsafe.</li>
          </ul>
        </section>

        <p className="hero-copy">
          For emergency assistance in India, call <a href="tel:112">112</a>. For cyber
          financial fraud, contact your bank immediately and use the official National
          Cyber Crime Reporting Portal at{" "}
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">
            cybercrime.gov.in
          </a>.
        </p>
        <p><Link href="/blog">Read more guides</Link> · <Link href="/contact">Contact</Link></p>
      </article>
    </main>
  );
}
