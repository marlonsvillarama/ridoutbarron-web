const modules = import.meta.glob('/src/content/posts/*.md', { eager: true });

const slugFromPath = (path) => path.split('/').pop().replace(/\.md$/, '');

/** "Tips & Tricks" → "tips-and-tricks" */
export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '') // strip accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/* Display names for categories whose frontmatter label differs from the site's
   naming. The slug still comes from the frontmatter so existing URLs don't change. */
const CATEGORY_LABELS = {
  'Wills & Estate': 'Wills & Estates'
};

const rawModules = import.meta.glob('/src/content/posts/*.md', { eager: true, query: '?raw', import: 'default' });

/** Reading time at ~150 words per minute, rounded up: an unhurried pace for legal material and for
    older readers, so a 250-word article reads "2 minute read"; counted from the article body (frontmatter and tags
    stripped). This replaces the frontmatter `duration`, which is kept only as a fallback. */
function readingMinutes(path) {
  const raw = rawModules[path];
  if (typeof raw !== 'string') return undefined;
  const body = raw.replace(/^---[\s\S]*?---/, '').replace(/<[^>]+>/g, ' ');
  const words = body.split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;
  return words ? Math.max(1, Math.ceil(words / 150)) : undefined;
}

function toPost(path, mod) {
  const slug = slugFromPath(path);
  const rawCategory = mod.metadata?.category ?? 'Uncategorised';
  const category = CATEGORY_LABELS[rawCategory] ?? rawCategory;
  const categorySlug = slugify(rawCategory);
  return {
    ...mod.metadata,
    duration: readingMinutes(path) ?? mod.metadata?.duration,
    slug,
    category,
    categorySlug,
    link: `/guide/${categorySlug}/${slug}`
  };
}

/** All published posts (metadata only), newest first */
export const posts = Object.entries(modules)
  .map(([path, mod]) => toPost(path, mod))
  .filter((post) => post.published !== false && post.draft !== true && post.draft !== 'true')
  // Future-dated posts stay hidden until a build on or after their date.
  .filter((post) => !post.date || new Date(`${post.date}T00:00:00`) <= new Date())
  .sort((a, b) => new Date(b.date) - new Date(a.date));

/** Full module for one post: { default: Component, metadata } */
export function getPostModule(slug) {
  return modules[`/src/content/posts/${slug}.md`];
}

/** Metadata for one published post, or undefined */
export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}

/** [{ name, slug, count, link }] sorted alphabetically */
export function getCategories() {
  const map = new Map();
  for (const post of posts) {
    const existing = map.get(post.categorySlug);
    if (existing) existing.count++;
    else
      map.set(post.categorySlug, {
        name: post.category,
        slug: post.categorySlug,
        count: 1,
        link: `/guide/${post.categorySlug}`
      });
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function getCategory(categorySlug) {
  return getCategories().find((c) => c.slug === categorySlug);
}

/** Posts in a category, optionally excluding one */
export function getPostsInCategory(categorySlug, excludeSlug) {
  return posts.filter((p) => p.categorySlug === categorySlug && p.slug !== excludeSlug);
}