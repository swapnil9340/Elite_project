import Link from "next/link";
import { services } from "../data/services";
import { cities } from "../data/cities";
import FeaturedCitiesBacklinks from "../components/FeaturedCitiesBacklinks";

const SITE_URL = "https://www.safecompanion.in";

export const metadata = {
  title: "All Services | VIP Companion, Gigolo, Playboy & Male Escort – Safe Companion India",
  description:
    "Compare Safe Companion India’s companion services, including VIP, event and travel options. Review service details, choose a listed city, and confirm availability and terms before booking.",
  keywords: [
    "all male companion services India",
    "gigolo playboy callboy India",
    "male escort services list",
    "ladies service options India",
    "VIP male companion service India",
    "high-profile male companion India",
    ...cities.map((city) => `male companion service in ${city.name}`),
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "All Services – Safe Companion India",
    description:
      "VIP male companion, gigolo, playboy, callboy, male escort, boyfriend on rent, event and travel companion services across India.",
    url: `${SITE_URL}/services`,
    type: "website",
  },
};

export default function ServicesIndex() {
  return (
    <main className="page-shell loaded">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link href="/">Home</Link> <span>›</span> <span>Services</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">All Services</p>
        <h1>All Companion Services Offered by Safe Companion India</h1>
        <p className="hero-copy">
          Browse the services listed on this site. Availability, booking scope,
          and rates can vary by city and date; confirm the details before
          arranging a booking.
        </p>
      </section>

      <section className="section service-grid">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="service-card"
          >
            <h3>{s.name}</h3>
            <p>{s.intro}</p>
            <span className="button tertiary">View Details →</span>
          </Link>
        ))}
      </section>

      <section className="section">
        <h2>Choose a Service That Fits Your Plans</h2>
        <p>
          Start with the occasion and the kind of company you want. Event
          companion bookings are intended for attending a planned social or
          formal occasion; travel companion requests need a clear itinerary
          and dates; and VIP requests depend on which profiles are available
          for your city and schedule. Read each service page for its description
          rather than assuming every option includes the same arrangements.
        </p>
        <p>
          Browse the <Link href="/city">city directory</Link> to find a
          location-specific page. A city listing does not guarantee that a
          particular profile is free on your requested date, so confirm
          availability directly before making plans.
        </p>
      </section>

      <section className="section alt">
        <h2>Guides for Female Companionship</h2>
        <ul className="feature-list">
          <li>
            <Link href="/services/female-companion-service">
              Female companion enquiries for adults
            </Link>
          </li>
          <li>
            <Link href="/services/lesbian-companion-service">
              Female-for-female companion service
            </Link>
          </li>
          <li>
            <Link href="/guides/lesbian-companion-booking">
              Booking guide for lesbian and queer women
            </Link>
          </li>
        </ul>
      </section>

      <section className="section cities-section">
        <h2>Browse Companion Services by City</h2>
        <p>
          Choose a city to see its local service information. Confirm the
          requested service and profile availability for your dates directly;
          listings do not guarantee availability.
        </p>
        <div className="cities-grid">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/city/${city.slug}`}
              className="city-badge"
            >
              Male companion services in {city.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="section alt">
        <h2>What to Confirm Before Booking</h2>
        <p>
          A clear written conversation helps both sides understand the request.
          Before you agree to a booking, confirm:
        </p>
        <ul className="feature-list">
          <li>The service, date, start time, duration, and agreed meeting location.</li>
          <li>
            The full price and any travel, venue, waiting-time, or cancellation
            costs that may apply.
          </li>
          <li>
            What is and is not included; participation must be voluntary, and
            either person can set boundaries or decline.
          </li>
          <li>
            The profile and availability through the contact details published
            on this website before sharing sensitive personal information.
          </li>
        </ul>
        <p>
          Do not share passwords, one-time passcodes, or payment PINs. Avoid
          sending identity or financial documents unless you have independently
          confirmed why they are needed and who will receive them. If a
          booking detail is unclear, pause and ask for clarification instead
          of relying on assumptions.
        </p>
        <p>
          To request details, use the <Link href="/contact">contact page</Link>.
          Read the <Link href="/privacy">privacy policy</Link> before submitting
          personal information.
        </p>
      </section>

      <section className="section">
        <h2>Independent Consumer and Online-Safety Resources</h2>
        <p>
          These are independent Government of India resources, not Safe
          Companion India services or endorsements. The{" "}
          <a
            href="https://consumerhelpline.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            National Consumer Helpline
          </a>{" "}
          explains how consumers can register and track a grievance. For
          reporting online cybercrime, use the{" "}
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            National Cyber Crime Reporting Portal
          </a>
          .
        </p>
      </section>

      <FeaturedCitiesBacklinks />
    </main>
  );
}
