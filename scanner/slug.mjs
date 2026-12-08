/**
 * Convert a rule/engine label into the stable slug used by report anchors.
 *
 * Shared by the report renderer and the remediation grouping model so a
 * priority fix can link to the canonical rule card without duplicating the
 * slug algorithm.
 *
 * @param {string} text
 * @returns {string}
 */
export function slugify(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
