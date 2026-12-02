import Link from "next/link";

const SITE_URL = "https://www.safecompanion.in";

export const metadata = {
  title:
    "About Safe Companion India",
  description:
    "Learn about Safe Companion India, its published information, contact options, and privacy and safety guidance.",
  keywords: [
    "about safe companion India",
    "trusted male companion India",
    "verified gigolo platform India",
    "safe companion company",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Safe Companion India",
    description:
      "Information about adult companionship enquiries and how to contact the team.",
    url: `${SITE_URL}/about`,
    type: "website",
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Safe Companion India",
  url: `${SITE_URL}/about`,
  mainEntity: {
    "@type": "Organization",
    name: "Safe Companion India",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "Information about adult companionship enquiries in selected Indian cities.",
    areaServed: "IN",
    sameAs: [],
  },
};

export default function AboutPage() {
  return (
    <main className="page-shell loaded">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link href="/">Home</Link> <span>›</span> <span>About</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">About Us</p>
        <h1>About Safe Companion India</h1>
        <p className="hero-copy">
          Safe Companion India publishes information for adults considering companionship enquiries. Contact the team to confirm current availability, pricing, and terms before making a decision.
        </p>
      </section>

      <section className="section feature-section">
        <div className="feature-panel">
          <h2>Our Mission</h2>
          <p>
            To provide women across India with a safe, transparent, and
            judgment-free way to book genuine male companionship. We believe
            every woman deserves the freedom to seek companionship on her own
            terms, without scams, without stigma, and without hidden costs.
          </p>
        </div>
        <div className="feature-panel">
          <h2>Our Values</h2>
          <ul className="feature-list">
            <li>✓ Verified profiles only — fully verified</li>
            <li>✓ Transparent pricing — no hidden charges</li>
            <li>✓ Complete discretion and confidentiality</li>
            <li>✓ Zero tolerance for scams or fake bookings</li>
            <li>✓ Safety-first for both clients and companions</li>
          </ul>
        </div>
      </section>



      <section className="section">
        <h2>Get In Touch</h2>
        <p>
          Have questions? <Link href="/contact">Contact us</Link>, read our{" "}
          <Link href="/privacy">privacy policy</Link>, or browse our{" "}
          <Link href="/blog">blog</Link> for expert guides.
        </p>
      </section>
    </main>
  );
}
