// Lightweight smoke test. Start the app then: node smoke-test.mjs
const BASE = process.env.SMOKE_BASE_URL ?? "http://localhost:3000";
let failures = 0;
async function check(name, fn) {
  try { await fn(); console.log(`  ok   ${name}`); }
  catch (err) { failures++; console.log(`  FAIL ${name}: ${err.message}`); }
}
function assert(c, m) { if (!c) throw new Error(m); }

console.log(`RecruiterAI smoke test against ${BASE}\n`);

await check("home page returns 200", async () => {
  const res = await fetch(`${BASE}/`);
  assert(res.status === 200, `got ${res.status}`);
  assert((await res.text()).includes("RecruiterAI"), "home missing RecruiterAI");
});
await check("login is public (200)", async () => {
  const res = await fetch(`${BASE}/login`, { redirect: "manual" });
  assert(res.status === 200, `got ${res.status}`);
});
await check("admin redirects unauthenticated", async () => {
  const res = await fetch(`${BASE}/admin`, { redirect: "manual" });
  assert(res.status === 307 || res.status === 302, `got ${res.status}`);
});
await check("careers page is public (200 or 404, not redirect)", async () => {
  const slug = process.env.SMOKE_SLUG ?? "doesnotexist";
  const res = await fetch(`${BASE}/careers/${slug}`, { redirect: "manual" });
  assert(res.status === 200 || res.status === 404, `got ${res.status}`);
});
await check("generate-jd validates input (400)", async () => {
  const res = await fetch(`${BASE}/api/ai/generate-jd`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
  assert(res.status === 400, `got ${res.status}`);
});
await check("screen-resume validates input (400)", async () => {
  const res = await fetch(`${BASE}/api/ai/screen-resume`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
  assert(res.status === 400, `got ${res.status}`);
});

console.log(`\n${failures === 0 ? "PASS" : `FAIL (${failures})`}`);
process.exit(failures === 0 ? 0 : 1);
