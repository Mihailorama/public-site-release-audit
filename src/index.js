export function parseSitemapUrls(xml) { return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((match) => match[1].trim()); }
export function auditText(text, forbidden = []) { const lower = text.toLowerCase(); return forbidden.filter((needle) => lower.includes(needle.toLowerCase())); }
export async function auditSite({ baseUrl, routes = [], forbidden = [], fetcher = fetch }) {
  const results = await Promise.all(routes.map(async (route) => { const response = await fetcher(new URL(route, baseUrl)); const text = await response.text(); return { route, status: response.status, findings: auditText(text, forbidden) }; }));
  return { pass: results.every((item) => item.status < 400 && item.findings.length === 0), results };
}
