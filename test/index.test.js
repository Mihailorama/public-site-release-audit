import test from "node:test"; import assert from "node:assert/strict";
import { auditSite, parseSitemapUrls } from "../src/index.js";
test("parses sitemap locations", () => assert.deepEqual(parseSitemapUrls("<url><loc>https://a.test/x</loc></url>"), ["https://a.test/x"]));
test("fails a route with forbidden public text", async () => { const report = await auditSite({baseUrl:"https://example.test",routes:["/"],forbidden:["private token"],fetcher:async()=>new Response("private token",{status:200})}); assert.equal(report.pass,false); });
