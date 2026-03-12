interface JsonLdProps {
  locale: string;
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://ibrahima-saidou-diallo.vercel.app";

export default function JsonLd({ locale }: JsonLdProps) {
  const isEn = locale === "en";

  // Person Schema
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Ibrahima Saidou Diallo",
    givenName: "Ibrahima Saidou",
    familyName: "Diallo",
    url: SITE_URL,
    image: `${SITE_URL}/og-image.png`,
    email: "torresdiallo21@gmail.com",
    telephone: "+221784871750",
    jobTitle: isEn ? "Junior Web Developer" : "Developpeur Web Junior",
    description: isEn
      ? "Junior web developer based in Dakar, specialized in React.js, Python, Django, and WordPress."
      : "Developpeur web junior base a Dakar, specialise en React.js, Python, Django et WordPress.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dakar",
      addressCountry: isEn ? "Senegal" : "Sénégal",
    },
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Groupe SUPDECO Dakar",
        url: "https://www.supdeco.sn/",
      },
    ],
    knowsAbout: [
      "JavaScript",
      "React",
      "Next.js",
      "Python",
      "Django",
      "WordPress",
      "Laravel",
      "Node.js",
      "Java",
      "Vue.js",
      "Angular",
      "Supabase",
      "Streamlit",
      "Artificial Intelligence",
      "Git",
    ],
    knowsLanguage: [
      { "@type": "Language", name: "French", alternateName: "fr" },
      { "@type": "Language", name: "English", alternateName: "en" },
    ],
    sameAs: [
      "https://www.linkedin.com/in/ibrahima-saidou-diallo-049302329",
      "https://github.com/ibrahima-diallo-dev",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Junior Entreprise SUPDECO",
    },
  };

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Ibrahima Saidou Diallo — Portfolio",
    description: isEn
      ? "Portfolio of Ibrahima Saidou Diallo, junior web developer based in Dakar."
      : "Portfolio de Ibrahima Saidou Diallo, developpeur web junior base a Dakar.",
    publisher: { "@id": `${SITE_URL}/#person` },
    inLanguage: [
      { "@type": "Language", name: "French", alternateName: "fr" },
      { "@type": "Language", name: "English", alternateName: "en" },
    ],
  };

  // WebPage Schema
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/${locale}/#webpage`,
    url: `${SITE_URL}/${locale}`,
    name: isEn
      ? "Ibrahima Saidou Diallo — Junior Web Developer"
      : "Ibrahima Saidou Diallo — Developpeur Web Junior",
    description: isEn
      ? "Portfolio of Ibrahima Saidou Diallo, junior web developer specialized in React.js, Python, Django, and WordPress."
      : "Portfolio de Ibrahima Saidou Diallo, developpeur web junior specialise en React.js, Python, Django et WordPress.",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
    inLanguage: locale === "fr" ? "fr-FR" : "en-US",
    dateCreated: "2025-12-01",
    dateModified: new Date().toISOString().split("T")[0],
  };

  // ProfilePage Schema (Google specific for portfolio/about pages)
  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/${locale}/#profilepage`,
    url: `${SITE_URL}/${locale}`,
    mainEntity: { "@id": `${SITE_URL}/#person` },
    dateCreated: "2025-12-01",
    dateModified: new Date().toISOString().split("T")[0],
  };

  // ItemList Schema for Projects (rich results)
  const projectListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: isEn ? "Projects" : "Projets",
    description: isEn
      ? "Featured projects by Ibrahima Saidou Diallo"
      : "Projets phares de Ibrahima Saidou Diallo",
    numberOfItems: 6,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "SoftwareApplication",
          name: "Junior Entreprise SUPDECO",
          url: "https://junior-entreprise.supdeco.sn/",
          description: isEn
            ? "Official club platform designed and deployed in production."
            : "Plateforme officielle du club, concue et deployee en production.",
          applicationCategory: "WebApplication",
          operatingSystem: "Web",
          author: { "@id": `${SITE_URL}/#person` },
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "SoftwareApplication",
          name: "TaskFlow",
          url: "https://taches-sage.vercel.app/",
          description: isEn
            ? "Smart task management application."
            : "Application intelligente de gestion de taches.",
          applicationCategory: "WebApplication",
          operatingSystem: "Web",
          author: { "@id": `${SITE_URL}/#person` },
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "SoftwareApplication",
          name: "Fabi Njie",
          url: "https://fabinjieofficiel.com/",
          description: isEn
            ? "Freelance coaching website."
            : "Site de coaching realise en freelance.",
          applicationCategory: "WebApplication",
          operatingSystem: "Web",
          author: { "@id": `${SITE_URL}/#person` },
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "SoftwareApplication",
          name: "Taaru Archi",
          url: "https://taarouarchi.com/",
          description: isEn
            ? "Architecture showcase website."
            : "Site vitrine d'architecture.",
          applicationCategory: "WebApplication",
          operatingSystem: "Web",
          author: { "@id": `${SITE_URL}/#person` },
        },
      },
      {
        "@type": "ListItem",
        position: 5,
        item: {
          "@type": "SoftwareApplication",
          name: "Epiphany Business Services",
          url: "https://epiphanybusinessservices.com/",
          description: isEn
            ? "Business portal focused on service showcase."
            : "Portail entreprise oriente presentation des services.",
          applicationCategory: "WebApplication",
          operatingSystem: "Web",
          author: { "@id": `${SITE_URL}/#person` },
        },
      },
      {
        "@type": "ListItem",
        position: 6,
        item: {
          "@type": "SoftwareApplication",
          name: "NeoNote",
          description: isEn
            ? "AI education platform with automatic MCQ generation and performance tracking."
            : "Plateforme IA education avec generation automatique de QCM et suivi de performance.",
          applicationCategory: "WebApplication",
          operatingSystem: "Web",
          author: { "@id": `${SITE_URL}/#person` },
        },
      },
    ],
  };

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isEn ? "Portfolio" : "Portfolio",
        item: `${SITE_URL}/${locale}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
