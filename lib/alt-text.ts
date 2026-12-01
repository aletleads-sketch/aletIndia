/** Words that should keep a fixed spelling when an alt text is made from a file name. */
const WORDS: Record<string, string> = {
  ios: "iOS",
  ui: "UI",
  ux: "UX",
  ai: "AI",
  ml: "ML",
  crm: "CRM",
  seo: "SEO",
  ppc: "PPC",
  api: "API",
  alet: "ALET",
  sawari: "Savaari",
  savaari: "Savaari",
  deiveries: "Deliveries",
  fantasybuzz: "FantasyBuzz",
  "3d": "3D",
  "5g": "5G",
  ar: "AR",
};

/**
 * A readable description made from an image's file name, e.g.
 * "/images/_opt/services/ios-app-development-1400.webp" → "iOS app development".
 */
export function altFromSrc(src: string): string {
  const file = decodeURIComponent(src.split("?")[0].split("/").pop() ?? "");
  const words = file
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[-_](\d+w?|hd|opt|copy)$/gi, "")
    .replace(/[-_](\d+w?|hd|opt|copy)$/gi, "")
    .split(/[-_\s.]+/)
    .filter((word) => word && !/^\d+$/.test(word))
    .map((word) => WORDS[word.toLowerCase()] ?? word.toLowerCase());
  if (!words.length) return "ALET India";
  const text = words.join(" ");
  // Keep fixed spellings such as "iOS" at the start; otherwise start with a capital.
  return Object.values(WORDS).includes(words[0]) ? text : text.charAt(0).toUpperCase() + text.slice(1);
}

/** The given alt text, or `context` plus a description from the file name when it is empty. */
export function imageAlt(src: unknown, alt?: string | null, context?: string): string {
  const given = typeof alt === "string" ? alt.trim() : "";
  if (given) return given;
  const fromFile = typeof src === "string" ? altFromSrc(src) : "";
  if (context && fromFile) return `${fromFile} – ${context}`;
  return context || fromFile || "ALET India";
}
