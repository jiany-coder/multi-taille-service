import { ARTICLES } from "@/data/articles";
import { LOCAL_PAGES } from "@/data/localPages";

// Catégories de blog pertinentes pour chaque service (ordre = priorité)
const CATS_BY_SERVICE = {
  elagage: ["elagage", "arbres", "abattage"],
  "abattage-arbres": ["abattage", "arbres", "conseils-reglementation"],
  dessouchage: ["abattage", "arbres"],
  "taille-de-haie": ["taille-de-haie", "conseils-reglementation"],
  debroussaillage: ["entretien-espaces-verts", "conseils-reglementation", "entretien-de-jardin"],
  jardinier: ["jardinage", "entretien-de-jardin", "entretien-espaces-verts"],
  paysagiste: ["paysagisme", "jardinage"],
  "entretien-de-jardin": ["entretien-de-jardin", "jardinage"],
  "entretien-espaces-verts": ["entretien-espaces-verts", "entretien-de-jardin"],
  "tonte-de-pelouse": ["jardinage", "entretien-de-jardin"],
  "entretien-exterieur": ["entretien-espaces-verts", "paysagisme", "jardinage"],
};

const SERVICE_BY_CAT = {
  elagage: "elagage",
  arbres: "elagage",
  abattage: "elagage",
  "taille-de-haie": "taille-de-haie",
  jardinage: "jardinier",
  "entretien-de-jardin": "jardinier",
  "entretien-espaces-verts": "jardinier",
  paysagisme: "paysagiste",
  "conseils-reglementation": "jardinier",
};

const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const toLink = (a) => ({ to: `/conseils/${a.slug}`, label: a.h1 || a.title, sub: a.excerpt });

// Articles utiles pour une page de service ou une page locale (décalage propre à chaque page)
export const articlesFor = (serviceSlug, seed, n = 3) => {
  const cats = CATS_BY_SERVICE[serviceSlug] || ["jardinage"];
  const pool = ARTICLES.filter((a) => cats.includes(a.category));
  const list = pool.length ? pool : ARTICLES;
  const start = hash(seed) % list.length;
  return Array.from({ length: Math.min(n, list.length) }, (_, i) => toLink(list[(start + i * 2) % list.length]));
};

// Articles liés à un article : même rubrique d'abord, puis une rubrique voisine
export const relatedArticles = (article, n = 5) => {
  const same = ARTICLES.filter((a) => a.category === article.category && a.slug !== article.slug);
  const idx = hash(article.slug) % Math.max(same.length, 1);
  const rotated = [...same.slice(idx), ...same.slice(0, idx)].slice(0, n - 2);
  const cats = CATS_BY_SERVICE[SERVICE_BY_CAT[article.category]] || [];
  const near = ARTICLES.filter((a) => a.category !== article.category && cats.includes(a.category));
  const start = near.length ? hash(article.slug + "x") % near.length : 0;
  const extra = near.length ? [near[start], near[(start + 3) % near.length]] : [];
  const seen = new Set();
  return [...rotated, ...extra].filter((a) => a && !seen.has(a.slug) && seen.add(a.slug)).map(toLink);
};

// Pages locales à proposer depuis un article (service lié, communes variées selon l'article)
export const localPagesForArticle = (article, n = 4) => {
  const svc = SERVICE_BY_CAT[article.category] || "jardinier";
  const pool = LOCAL_PAGES.filter((p) => p.serviceSlug === svc);
  const start = hash(article.slug) % pool.length;
  return Array.from({ length: Math.min(n, pool.length) }, (_, i) => {
    const p = pool[(start + i * 5) % pool.length];
    return { to: `/${p.slug}`, label: `${p.shortName} à ${p.city}`, sub: p.meta };
  });
};

export const serviceSlugForArticle = (article) => SERVICE_BY_CAT[article.category] || "jardinier";

// Derniers conseils pour le pied de page et l'accueil (rubriques variées)
export const featuredArticles = (n = 6) => {
  const cats = ["elagage", "taille-de-haie", "abattage", "jardinage", "paysagisme", "conseils-reglementation", "arbres", "entretien-de-jardin"];
  const out = [];
  for (const c of cats) {
    const a = ARTICLES.filter((x) => x.category === c)[0];
    if (a) out.push(toLink(a));
    if (out.length >= n) break;
  }
  return out;
};
