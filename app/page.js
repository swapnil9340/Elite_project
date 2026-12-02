import HomeContent from "./components/HomeContent";
import { faqItems } from "./components/faqData";

const SITE_URL = "https://www.safecompanion.in";

export const metadata = {
  title:
    "Safe Companion India | Genuine Male Escort, Gigolo & Playboy Service for Women – No Hidden Charges",
  description:
    "Safe Companion India shares information about adult companionship enquiries in selected Indian cities. Contact the team to confirm current availability, pricing, and terms before making a decision.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Safe Companion India | Genuine Male Companion Service – No Hidden Charges",
    description:
      "Information about adult companionship enquiries in selected Indian cities. Contact the team to confirm current availability and terms.",
    url: SITE_URL,
    type: "website",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
  ],
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Male Companion & Escort Service",
  provider: {
    "@type": "Organization",
    name: "Safe Companion India",
    url: SITE_URL,
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  description:
    "Information about adult companionship enquiries in selected Indian cities.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <HomeContent />
    </>
  );
}
