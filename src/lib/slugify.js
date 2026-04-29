/**
 * Converts an item name to a URL-safe slug.
 * e.g. "Kia Sonet" -> "kia-sonet"
 */
export function slugify(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

/**
 * Finds a product from the list by its slug.
 */
export function findBySlug(products, slug) {
  return products.find((p) => slugify(p.itemname) === slug) || null;
}
