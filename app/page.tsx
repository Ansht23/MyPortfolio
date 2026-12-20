import Homepage from "../components/Homepage";
import { person } from "../data/content";
import { siteUrl, siteDescription } from "../data/site";
export default function Page() {
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl.href}#profile`,
    url: siteUrl.href,
    name: `${person.name} — Developer portfolio`,
    description: siteDescription,
    mainEntity: {
      "@type": "Person", "@id": `${siteUrl.href}#person`,
      name: person.name, url: siteUrl.href, jobTitle: person.role,
      sameAs: [person.github, person.linkedin],
      homeLocation: { "@type": "Place", name: person.location },
      knowsAbout: ["React", "Next.js", "TypeScript", "PostgreSQL"],
    },
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }} /><Homepage /></>;
}
