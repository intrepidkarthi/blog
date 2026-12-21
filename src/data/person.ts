// The one Person entity for the site. Every page's JSON-LD points at PERSON_ID,
// so search engines resolve "Karthikeyan NG" to a single person, not one per page.
export const SITE = "https://intrepidkarthi.com";
export const PERSON_ID = `${SITE}/#person`;

export const personRef = { "@id": PERSON_ID, "@type": "Person", name: "Karthikeyan NG", url: SITE };

export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Karthikeyan NG",
  alternateName: [
    "Karthikeyan N.G.",
    "Karthikeyan Ng",
    "Karthikeyan Natarajan Gnanapalam",
    "Karthik",
    "intrepidkarthi",
  ],
  jobTitle: "CTO & CISO",
  worksFor: { "@type": "Organization", name: "Vision" },
  description:
    "Engineer, author and speaker. CTO & CISO at Vision, building stablecoin settlement infrastructure. Builder of DailyVox, an on-device AI voice journal. Co-author of Mobile Artificial Intelligence Projects (Packt).",
  url: SITE,
  mainEntityOfPage: `${SITE}/about/`,
  image: `${SITE}/icon-512.png`,
  email: "intrepidkarthi@gmail.com",
  birthPlace: { "@type": "Place", name: "Madurai, Tamil Nadu, India" },
  homeLocation: [
    { "@type": "Place", name: "Bengaluru, India" },
    { "@type": "Place", name: "Dubai, United Arab Emirates" },
  ],
  sameAs: [
    "https://twitter.com/intrepidkarthi",
    "https://github.com/intrepidkarthi",
    "https://linkedin.com/in/intrepidkarthi",
    "https://medium.com/@intrepidkarthi",
    "https://scholar.google.com/citations?user=WmvsHlMAAAAJ",
    "https://getdailyvox.com",
    "https://feaws.xyz",
    "https://www.amazon.com/dp/B07JKWLH3G",
  ],
  knowsAbout: [
    "Stablecoin Settlement",
    "Crypto Infrastructure",
    "Information Security",
    "Quantitative Trading",
    "On-device AI",
    "Mobile AI",
    "Machine Learning",
  ],
};

export const books = [
  {
    "@type": "Book",
    name: "Mobile Artificial Intelligence Projects",
    author: { "@id": PERSON_ID },
    publisher: { "@type": "Organization", name: "Packt" },
    datePublished: "2018",
    url: "https://www.amazon.com/dp/B07JKWLH3G",
  },
  {
    "@type": "Book",
    name: "Machine Learning for Mobile Applications",
    author: { "@id": PERSON_ID },
    publisher: { "@type": "Organization", name: "Packt" },
    datePublished: "2018",
    url: "https://www.amazon.in/Machine-Learning-Projects-MobileApplications-ebook/dp/B07F2GZQWH/",
  },
];
