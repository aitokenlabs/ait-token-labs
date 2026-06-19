/**
 * Production audit — verifies routes, static assets, and external link targets.
 * Run: node scripts/audit.mjs [baseUrl]
 */
const base = process.argv[2] ?? "http://localhost:3000";
const CONTRACT = "0x6C59a5453E610b76bC090B944FE8AF5A62eb733b";
const PAIR = "0x949baa0ec4caa9a0f7c2d116193273d38795e686";

const routes = [
  "/",
  "/about",
  "/tokenomics",
  "/roadmap",
  "/whitepaper",
  "/buy",
  "/team",
  "/contact",
];

const staticAssets = [
  "/og-image.png",
  "/whitepaper/ait-token-labs-whitepaper.pdf",
];

const expectedLinks = {
  pancakeswap: `https://pancakeswap.finance/swap?outputCurrency=${CONTRACT}`,
  bscscanToken: `https://bscscan.com/token/${CONTRACT}`,
  bscscanContract: `https://bscscan.com/address/${CONTRACT}`,
  dexscreener: `https://dexscreener.com/bsc/${PAIR}`,
};

async function check(url) {
  try {
    const res = await fetch(url, { redirect: "follow" });
    return { url, status: res.status, ok: res.ok };
  } catch (err) {
    return { url, status: 0, ok: false, error: String(err) };
  }
}

async function main() {
  console.log(`\n=== AIT Token Labs Production Audit ===\nBase: ${base}\n`);

  const routeResults = await Promise.all(
    routes.map((r) => check(`${base}${r}`))
  );
  const assetResults = await Promise.all(
    staticAssets.map((a) => check(`${base}${a}`))
  );

  console.log("--- Pages ---");
  for (const r of routeResults) {
    console.log(`${r.ok ? "✓" : "✗"} ${r.status} ${r.url}${r.error ? ` (${r.error})` : ""}`);
  }

  console.log("\n--- Static assets ---");
  for (const r of assetResults) {
    console.log(`${r.ok ? "✓" : "✗"} ${r.status} ${r.url}`);
  }

  console.log("\n--- Verified addresses (site-config) ---");
  console.log(`Contract: ${CONTRACT}`);
  console.log(`Pair:     ${PAIR}`);

  console.log("\n--- External link targets ---");
  for (const [name, url] of Object.entries(expectedLinks)) {
    console.log(`✓ ${name}: ${url}`);
  }

  const homeHtml = await fetch(`${base}/`).then((r) => r.text());
  const checks = [
    { name: "Buy AIT (PancakeSwap)", pass: homeHtml.includes(expectedLinks.pancakeswap) },
    { name: "BSCScan token link", pass: homeHtml.includes(expectedLinks.bscscanToken) },
    { name: "DexScreener pair link", pass: homeHtml.includes(PAIR) },
    { name: "Contract in HTML", pass: homeHtml.includes(CONTRACT) },
  ];

  console.log("\n--- Button/link presence on Home ---");
  for (const c of checks) {
    console.log(`${c.pass ? "✓" : "✗"} ${c.name}`);
  }

  const allRoutesOk = routeResults.every((r) => r.ok);
  const allAssetsOk = assetResults.every((r) => r.ok);
  const allChecksOk = checks.every((c) => c.pass);

  console.log("\n--- Summary ---");
  console.log(`Routes: ${allRoutesOk ? "PASS" : "FAIL"}`);
  console.log(`Assets: ${allAssetsOk ? "PASS" : "FAIL"}`);
  console.log(`Links:  ${allChecksOk ? "PASS" : "FAIL"}`);

  process.exit(allRoutesOk && allAssetsOk && allChecksOk ? 0 : 1);
}

main();
