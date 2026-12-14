// Romanized URL slugs for the Bengali category names.
export const CATEGORY_SLUGS: Record<string, string> = {
  "কাব্যগ্রন্থ": "kabyagrantha",
  "কবিতা": "kobita",
  "উপন্যাস": "uponyas",
  "ছোটগল্প": "chhotogolpo",
  "ছড়া": "chhora",
  "নাটক": "natok",
  "গবেষণা": "gabeshona",
  "গবেষণামূলক": "gabeshonamulok",
  "ইসলামিক": "islamic",
  "প্রেরণামূলক": "preronamulok",
  "আত্মজীবনী": "attajiboni",
  "গীতি": "giti",
  "ভ্রমণ/স্মৃতিকথা": "bhromon-smritikatha",
  "সাহিত্য পত্রিকা": "sahitya-patrika",
  "পত্রিকা": "patrika",
  "অন্যান্য": "onyanno",
};

export function categorySlug(category: string): string {
  return CATEGORY_SLUGS[category] || encodeURIComponent(category);
}

export function categoryFromSlug(slug: string): string | undefined {
  return Object.keys(CATEGORY_SLUGS).find((c) => CATEGORY_SLUGS[c] === slug);
}
