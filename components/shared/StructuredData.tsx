import { SITE_URL, contact, studio } from "@/lib/site";
import { services } from "@/data/services";
import { siteMedia } from "@/lib/frames";

/** JSON-LD describing the studio, for search engines and AI crawlers. */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": `${SITE_URL}/#studio`,
        name: studio.name,
        description: studio.description,
        url: SITE_URL,
        image: `${SITE_URL}${siteMedia.hero.poster}`,
        telephone: contact.phones.map((p) => p.e164),
        email: contact.email,
        sameAs: [contact.instagramUrl],
        areaServed: "IN",
        knowsAbout: services.map((s) => s.title),
        makesOffer: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
            url: `${SITE_URL}/services/${s.slug}`,
          },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: studio.name,
        publisher: { "@id": `${SITE_URL}/#studio` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
