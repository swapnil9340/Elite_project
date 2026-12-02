"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { faqItems } from "./faqData";
import { services } from "../data/services";
import { cities } from "../data/cities";
import { PHONE_NUMBER, telegramLink } from "../lib/contact";
const whatsappNumber = PHONE_NUMBER;
const whatsappLink = `https://wa.me/91${whatsappNumber}?text=Hello%2C%20I%20am%20interested%20in%20your%20premium%20companion%20service.`;
const smsLink = `sms:+91${whatsappNumber}?body=Hello%2C%20I%20want%20to%20book%20a%20companion%20service.`;
const emailLink = `mailto:contact@safecompanion.in?subject=Companion%20Booking%20Request&body=Hello%2C%20I%20would%20like%20to%20book%20a%20companion%20service.%20Please%20share%20details.`;

export default function HomeContent() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`page-shell ${isLoaded ? "loaded" : ""}`}>
      <section className="hero hero-grid">
        <div className="hero-copy-block">
          <p className="eyebrow animate-fade-in">
            Genuine Male Companion Service
          </p>
          <h1 className="animate-slide-up">
            Adult Companionship Enquiries in Selected Indian Cities
          </h1>
          <p className="hero-copy animate-fade-in-delay">
            Safe Companion India provides information for adults considering companionship enquiries. Contact the team to confirm whether a service is currently available in your city, and ask for written details about pricing, terms, and safety before making a decision.
          </p>

          <div className="hero-actions animate-bounce-in">
            <a
              className="button primary"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              <span className="button-icon">💬</span>
              Chat on WhatsApp
            </a>
            <Link className="button secondary" href="/contact">
              <span className="button-icon">📝</span>
              Book a Session
            </Link>
          </div>
        </div>

      </section>

      <section id="services" className="section service-grid">
        <h2 className="section-title animate-fade-in">
          Services Available in All Major Cities
        </h2>
        <div className="service-card float-animation">
          <div className="service-icon">🏙️</div>
          <h3>Discreet Meetings (All Cities)</h3>
          <p>
            Confidential meetings in Bhopal, Indore, Mumbai, Delhi, Bangalore,
            Hyderabad — all major Indian cities. No hidden charges.
          </p>
          <a
            className="button tertiary"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            <span className="button-icon">📍</span>
            Request Info
          </a>
        </div>
        <div className="service-card float-animation">
          <div className="service-icon">🎭</div>
          <h3>Event Companion</h3>
          <p>
            Attend events, dinners, or outings with a polished, confident
            partner.
          </p>
          <a
            className="button tertiary"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            <span className="button-icon">🎪</span>
            Check Availability
          </a>
        </div>
        <div className="service-card float-animation">
          <div className="service-icon">⏰</div>
          <h3>Personal Attention</h3>
          <p>
            Flexible and personalized time tailored to your comfort and
            schedule.
          </p>
          <a
            className="button tertiary"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            <span className="button-icon">💝</span>
            Send Request
          </a>
        </div>
      </section>

      <section id="features" className="section alt feature-section">
        <div className="feature-panel">
          <h2>Why Choose Safe Companion India — Genuine &amp; Trustworthy</h2>
          <p>
            Safe Companion India publishes information about adult companionship enquiries. Availability and arrangements vary, so confirm the details directly before proceeding.
          </p>
          <ul className="feature-list">
            <li>✓ Ask for written pricing and cancellation terms</li>
            <li>✓ Confirm current availability before making plans</li>
            <li>✓ Review privacy and safety information</li>
            <li>✓ Proceed only when all adults freely consent</li>
          </ul>
        </div>
        <div className="feature-panel steps-panel" id="how-it-works">
          <h2>How to Book (Simple 3 Steps)</h2>
          <div className="step-card">
            <strong>1. Share Details</strong>
            <p>
              Tell us your city (Bhopal, Indore, Delhi, etc.), date, time, and
              what you&apos;re looking for.
            </p>
          </div>
          <div className="step-card">
            <strong>2. Get Transparent Quote</strong>
            <p>
              Receive a genuine quote with NO HIDDEN CHARGES. Full price upfront
              with no surprise fees.
            </p>
          </div>
          <div className="step-card">
            <strong>3. Book &amp; Enjoy</strong>
            <p>
              Confirm booking and meet your discreet male companion. Genuine,
              trustworthy service.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className="section faq-section">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">
          Everything you need to know before booking with Safe Companion India.
        </p>
        <div className="faq-list">
          {faqItems.map((item, idx) => (
            <details className="faq-item" key={idx}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="connect" className="section connect-section">
        <h2 className="section-title">Connect With Us — 5 Easy Ways</h2>
        <p className="section-subtitle">
          Choose your preferred channel. Use the contact options below to ask about current availability and terms.
        </p>
        <div className="connect-grid">
          <a
            className="connect-card whatsapp"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            <span className="connect-icon">💬</span>
            <strong>WhatsApp</strong>
            <span className="connect-sub">Send an enquiry</span>
          </a>
          <a
            className="connect-card telegram"
            href={telegramLink}
            target="_blank"
            rel="noreferrer"
          >
            <span className="connect-icon">✈️</span>
            <strong>Telegram</strong>
            <span className="connect-sub">Private &amp; secure</span>
          </a>
          <a className="connect-card sms" href={smsLink}>
            <span className="connect-icon">✉️</span>
            <strong>SMS</strong>
            <span className="connect-sub">Quick text booking</span>
          </a>
          <a className="connect-card email" href={emailLink}>
            <span className="connect-icon">📧</span>
            <strong>Email</strong>
            <span className="connect-sub">contact@safecompanion.in</span>
          </a>
          <Link className="connect-card form" href="/contact">
            <span className="connect-icon">📝</span>
            <strong>Booking Form</strong>
            <span className="connect-sub">Fill &amp; submit</span>
          </Link>
        </div>
      </section>

      <section className="section contact-section">
        <h2>Book Your Genuine Male Companion Now</h2>
        <p>
          Authentic companion service for women across India — Bhopal, Indore,
          Mumbai, Delhi, Bangalore, Hyderabad, Pune, and 40+ cities. No extra
          charges. Transparent rates. Real service. Start your booking today.
        </p>
        <div className="hero-actions">
          <a
            className="button primary"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            Send WhatsApp Message
          </a>
          <Link className="button secondary" href="/contact">
            Fill Contact Form
          </Link>
        </div>
        <p className="privacy-note">
          You can also view our <Link href="/privacy">Privacy Policy</Link> for
          secure handling.
        </p>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Browse All Services</h2>
        <p className="section-subtitle">
          Click any service to see full details, pricing &amp; city
          availability.
        </p>
        <div className="cities-grid">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="city-badge"
            >
              {s.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">All Cities We Serve ({cities.length})</h2>
        <p className="section-subtitle">
          Click your city for verified male companion service in that area.
        </p>
        <div className="cities-grid">
          {cities.map((c) => (
            <Link
              key={c.slug}
              href={`/city/${c.slug}`}
              className="city-badge"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">For Women — Dedicated Pages</h2>
        <p className="section-subtitle">
          Special female-client-focused pages with area-wise availability.
        </p>
        <div className="cities-grid">
          <Link href="/for-women" className="city-badge">For Women — Index</Link>
          <Link href="/for-women/bhopal" className="city-badge">Bhopal — Ladies</Link>
          <Link href="/for-women/indore" className="city-badge">Indore — Ladies</Link>
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Bhopal — Verified Service (Now Active)</h2>
        <p className="section-subtitle">
          Bhopal callboy, gigolo, playboy &amp; male escort service — sirf ladies,
          housewives aur working women ke liye. MP Nagar, Arera Colony, New
          Market, Kolar Road covered. 100% discreet, transparent rates.
        </p>
        <div className="cities-grid">
          <Link href="/city/bhopal" className="city-badge">Bhopal Male Service</Link>
          <Link href="/city/bhopal/callboy-service" className="city-badge">Bhopal Callboy Service</Link>
          <Link href="/city/bhopal/gigolo-service" className="city-badge">Bhopal Gigolo Service</Link>
          <Link href="/city/bhopal/playboy-service" className="city-badge">Bhopal Playboy Service</Link>
          <Link href="/city/bhopal/male-escort-service" className="city-badge">Bhopal Male Escort Service</Link>
          <Link href="/city/bhopal/boyfriend-on-rent" className="city-badge">Boyfriend on Rent Bhopal</Link>
          <Link href="/city/bhopal/lesbian-companion-service" className="city-badge">Bhopal Lesbian Companion Service</Link>
          <Link href="/for-women/bhopal" className="city-badge">Bhopal Service for Women</Link>
          <Link href="/blog/boyfriend-on-rent-bhopal" className="city-badge">Bhopal Booking Guide 2026</Link>
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Indore — Verified Service (Now Active)</h2>
        <p className="section-subtitle">
          Indore callboy, gigolo, playboy &amp; male escort service — sirf
          ladies, housewives aur working women ke liye. Vijay Nagar, Palasia,
          AB Road, Rajwada, Bhanwarkuan covered. 100% discreet, transparent rates.
        </p>
        <div className="cities-grid">
          <Link href="/city/indore" className="city-badge">Indore Male Service</Link>
          <Link href="/city/indore/callboy-service" className="city-badge">Indore Callboy Service</Link>
          <Link href="/city/indore/gigolo-service" className="city-badge">Indore Gigolo Service</Link>
          <Link href="/city/indore/playboy-service" className="city-badge">Indore Playboy Service</Link>
          <Link href="/city/indore/male-escort-service" className="city-badge">Indore Male Escort Service</Link>
          <Link href="/city/indore/boyfriend-on-rent" className="city-badge">Boyfriend on Rent Indore</Link>
          <Link href="/city/indore/lesbian-companion-service" className="city-badge">Indore Lesbian Companion Service</Link>
          <Link href="/for-women/indore" className="city-badge">Indore Service for Women</Link>
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Delhi — Verified Service (Now Active)</h2>
        <p className="section-subtitle">
          Delhi callboy, gigolo, playboy &amp; male escort service — sirf
          ladies, housewives, working women aur college girls ke liye. South
          Delhi, Saket, Hauz Khas, GK, Vasant Vihar, CP, Dwarka covered. 100%
          discreet, transparent rates, no advance payment.
        </p>
        <div className="cities-grid">
          <Link href="/city/delhi" className="city-badge">Delhi Male Service</Link>
          <Link href="/city/delhi/callboy-service" className="city-badge">Delhi Callboy Service</Link>
          <Link href="/city/delhi/gigolo-service" className="city-badge">Delhi Gigolo Service</Link>
          <Link href="/city/delhi/playboy-service" className="city-badge">Delhi Playboy Service</Link>
          <Link href="/city/delhi/male-escort-service" className="city-badge">Delhi Male Escort Service</Link>
          <Link href="/city/delhi/boyfriend-on-rent" className="city-badge">Boyfriend on Rent Delhi</Link>
          <Link href="/city/delhi/ladies-service" className="city-badge">Delhi Ladies Service</Link>
          <Link href="/city/delhi/lesbian-companion-service" className="city-badge">Delhi Lesbian Companion Service</Link>
          <Link href="/city/delhi/event-companion" className="city-badge">Delhi Event Companion</Link>
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Gurgaon — Verified Service (Now Active)</h2>
        <p className="section-subtitle">
          Gurgaon callboy, gigolo, playboy &amp; male escort service — sirf
          ladies, MNC working women aur housewives ke liye. Cyber City, Golf
          Course Road, DLF Phases, Sohna Road covered. 100% discreet, direct
          contact, no agency, no advance.
        </p>
        <div className="cities-grid">
          <Link href="/city/gurgaon" className="city-badge">Gurgaon Male Service</Link>
          <Link href="/city/gurgaon/callboy-service" className="city-badge">Gurgaon Callboy Service</Link>
          <Link href="/city/gurgaon/gigolo-service" className="city-badge">Gurgaon Gigolo Service</Link>
          <Link href="/city/gurgaon/playboy-service" className="city-badge">Gurgaon Playboy Service</Link>
          <Link href="/city/gurgaon/male-escort-service" className="city-badge">Gurgaon Male Escort Service</Link>
          <Link href="/city/gurgaon/boyfriend-on-rent" className="city-badge">Boyfriend on Rent Gurgaon</Link>
          <Link href="/city/gurgaon/lesbian-companion-service" className="city-badge">Gurgaon Lesbian Companion Service</Link>
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Noida — Verified Service (Now Active)</h2>
        <p className="section-subtitle">
          Noida callboy, gigolo, playboy &amp; male escort service — sirf
          ladies, IT working women, housewives aur college girls (JIIT, Amity)
          ke liye. Sector 18, 62, Greater Noida, Noida Extension covered. No
          advance, direct contact.
        </p>
        <div className="cities-grid">
          <Link href="/city/noida" className="city-badge">Noida Male Service</Link>
          <Link href="/city/noida/callboy-service" className="city-badge">Noida Callboy Service</Link>
          <Link href="/city/noida/gigolo-service" className="city-badge">Noida Gigolo Service</Link>
          <Link href="/city/noida/playboy-service" className="city-badge">Noida Playboy Service</Link>
          <Link href="/city/noida/male-escort-service" className="city-badge">Noida Male Escort Service</Link>
          <Link href="/city/noida/boyfriend-on-rent" className="city-badge">Boyfriend on Rent Noida</Link>
          <Link href="/city/noida/lesbian-companion-service" className="city-badge">Noida Lesbian Companion Service</Link>
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Faridabad — Verified Service (Now Active)</h2>
        <p className="section-subtitle">
          Faridabad callboy, gigolo, playboy &amp; male escort service — sirf
          ladies, housewives aur working women ke liye. Sector 14, Sector 21,
          NIT Faridabad, Greater Faridabad covered. Affordable, direct contact,
          no advance.
        </p>
        <div className="cities-grid">
          <Link href="/city/faridabad" className="city-badge">Faridabad Male Service</Link>
          <Link href="/city/faridabad/callboy-service" className="city-badge">Faridabad Callboy Service</Link>
          <Link href="/city/faridabad/gigolo-service" className="city-badge">Faridabad Gigolo Service</Link>
          <Link href="/city/faridabad/playboy-service" className="city-badge">Faridabad Playboy Service</Link>
          <Link href="/city/faridabad/male-escort-service" className="city-badge">Faridabad Male Escort Service</Link>
          <Link href="/city/faridabad/boyfriend-on-rent" className="city-badge">Boyfriend on Rent Faridabad</Link>
          <Link href="/city/faridabad/lesbian-companion-service" className="city-badge">Faridabad Lesbian Companion Service</Link>
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Apply for Jobs</h2>
        <p className="section-subtitle">
          100% free registration, 48-hour verification.
        </p>
        <div className="cities-grid">
          <Link href="/join" className="city-badge">All Job Roles</Link>
          <Link href="/join/gigolo-job" className="city-badge">Gigolo Job</Link>
          <Link href="/join/playboy-job" className="city-badge">Playboy Job</Link>
          <Link href="/join/callboy-job" className="city-badge">Callboy Job</Link>
          <Link href="/join/male-escort-job" className="city-badge">Male Escort Job</Link>
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Read Our Latest Articles</h2>
        <p className="section-subtitle">
          Career guides, pricing, safety, legal status, city guides — all updated 2026.
        </p>
        <div className="cities-grid">
          <Link href="/blog" className="city-badge">All Articles</Link>
          <Link href="/blog/how-to-become-a-gigolo-in-india" className="city-badge">How to Become a Gigolo</Link>
          <Link href="/blog/playboy-job-salary-india" className="city-badge">Playboy Salary in India</Link>
          <Link href="/blog/callboy-job-legal-status-india" className="city-badge">Callboy Job Legal Status</Link>
          <Link href="/blog/how-to-find-genuine-male-escort-india" className="city-badge">Find Genuine Male Escort</Link>
          <Link href="/blog/gigolo-job-near-me" className="city-badge">Gigolo Job Near Me</Link>
          <Link href="/blog/boyfriend-on-rent-india" className="city-badge">Boyfriend on Rent</Link>
          <Link href="/blog/callboy-vs-gigolo-vs-playboy" className="city-badge">Callboy vs Gigolo vs Playboy</Link>
          <Link href="/blog/how-much-do-male-escorts-charge-india" className="city-badge">Male Escort Pricing</Link>
          <Link href="/blog/is-it-safe-to-book-male-companion" className="city-badge">Is It Safe to Book?</Link>
          <Link href="/blog/playboy-job-apply-online" className="city-badge">Apply Playboy Online</Link>
          <Link href="/blog/boyfriend-on-rent-bhopal" className="city-badge">Boyfriend on Rent in Bhopal</Link>
          <Link href="/blog/bhopal-callboy-direct-number-no-agency" className="city-badge">Bhopal Callboy Direct Number</Link>
          <Link href="/blog/playboy-service-cheap-rate-bhopal" className="city-badge">Bhopal Playboy Cheap Rate</Link>
          <Link href="/blog/indore-callboy-direct-number-no-agency" className="city-badge">Indore Callboy Direct Number</Link>
          <Link href="/blog/playboy-service-cheap-rate-indore" className="city-badge">Indore Playboy Cheap Rate</Link>
          <Link href="/blog/best-male-companion-service-bhopal-women" className="city-badge">Bhopal Women Guide</Link>
          <Link href="/blog/best-male-companion-service-indore-women" className="city-badge">Indore Women Guide</Link>
          <Link href="/blog/why-women-bhopal-indore-choose-male-companion" className="city-badge">Why Women Choose Us</Link>
          <Link href="/blog/first-time-booking-male-companion-women-guide" className="city-badge">First-Time Booking Guide</Link>
          <Link href="/blog/ladies-special-discreet-meeting-tips" className="city-badge">Discreet Meeting Tips</Link>
        </div>
      </section>

      <section className="section internal-hub-section">
        <h2 className="section-title">Featured Service × City Combinations</h2>
        <p className="section-subtitle">
          High-priority city + service combos — Bhopal &amp; Indore. Other
          cities listed on the full sitemap.
        </p>
        <div className="cities-grid">
          {cities
            .filter((c) => c.slug === "bhopal" || c.slug === "indore")
            .flatMap((c) =>
              services.map((s) => (
                <Link
                  key={`${c.slug}-${s.slug}`}
                  href={`/city/${c.slug}/${s.slug}`}
                  className="city-badge"
                >
                  {s.name} in {c.name}
                </Link>
              ))
            )}
        </div>
        <p style={{ textAlign: "center", marginTop: 16 }}>
          <Link href="/sitemap-html" className="button tertiary">
            View All {cities.length * services.length} City × Service Combos →
          </Link>
        </p>
      </section>
    </div>
  );
}
