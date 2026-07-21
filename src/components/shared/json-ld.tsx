import { siteConfig } from "@/data/site";
import { experience } from "@/data/experience";
import { education } from "@/data/education";

export function JsonLd() {
  const currentRole = experience[0];
  const socialUrls = siteConfig.social
    .filter((s) => s.icon !== "email")
    .map((s) => s.url);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    url: siteConfig.domain,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location,
    },
    sameAs: socialUrls,
    worksFor: {
      "@type": "Organization",
      name: currentRole.company,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.institution,
    },
    knowsAbout: siteConfig.keywords,
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
