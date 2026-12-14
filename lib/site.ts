export const SITE = {
  name: "Sehat Sahara AI",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://sehatsahara.com").replace(/\/$/, ""),
  description: "Saathi is a private, judgement-free health companion for rural Sindh, answering questions on TB, HIV, women's and adolescent health in Sindhi, Roman Urdu and English.",
  emergency: "1122",
  /* Fill these when the owner supplies them. Empty values hide the related UI. */
  email: "",        // e.g. "info@sehatsahara.com" once the mailbox exists
  whatsapp: "",     // e.g. "923001234567"
  reviewer: "",     // clinical reviewer's name and role
};

export const NAV = [
  { href: "/", key: "home" },
  { href: "/work", key: "work" },
  { href: "/community", key: "community" },
  { href: "/approach", key: "vision" },
  { href: "/partner", key: "partner" },
] as const;

/* Real figures with real sources. Only add a row when a source link exists. */
export const STATS = [
  { n: "1,915", label: "children registered HIV positive in Sindh", note: "January 2025 to June 2026, from a written reply to Pakistan's National Assembly.", src: "Geo News, reporting The News", href: "https://www.geo.tv/latest/689109-pakistan-registers-3900-children-with-hiv-in-18-months" },
  { n: "54%", label: "of women in Sindh have problems accessing healthcare", note: "Reported barrier to health services for women.", src: "World Bank factsheet", href: "https://www.worldbank.org/en/news/factsheet/2022/12/19/factsheet-sindh-integrated-health-and-population-project" },
  { n: "46%", label: "of women do not want to go alone to a health facility", note: "Mobility norms shape who reaches care.", src: "World Bank factsheet", href: "https://www.worldbank.org/en/news/factsheet/2022/12/19/factsheet-sindh-integrated-health-and-population-project" },
];
export const TB_STUDY = { href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8508279/", src: "Habib et al., 2021, IJERPH" };
