#!/usr/bin/env node

const target = process.argv[2];
if (!target || target === "-h" || target === "--help") {
	console.log("Usage: kakania-aeo <url> [--json]");
	console.log("Example: kakania-aeo https://stripe.com");
	console.log("\nRemote MCP Endpoint: https://kakania.org/mcp");
	process.exit(target ? 0 : 1);
}

const asJson = process.argv.includes("--json");

const res = await fetch("https://kakania.org/api/audit", {
	method: "POST",
	headers: { "Content-Type": "application/json" },
	body: JSON.stringify({ url: target }),
});

const data = await res.json();
if (!res.ok) {
	console.error(`Error: ${data.error ?? "Audit failed"}`);
	process.exit(1);
}

if (asJson) {
	console.log(JSON.stringify(data, null, 2));
	process.exit(0);
}

console.log(`\nKakania AEO Audit: ${data.domain}`);
console.log(`Score: ${data.score}/100 (Grade ${data.grade}) — ${data.verdict}`);
console.log(`Report: https://kakania.org/report/${encodeURIComponent(data.domain)}`);
console.log(`Badge:  https://kakania.org/badge/${encodeURIComponent(data.domain)}.svg\n`);
for (const p of data.pillars ?? []) {
	console.log(`  - ${p.label.padEnd(20)} ${p.score}/${p.maxScore}`);
}
const fixes = (data.checks ?? []).filter((c) => c.fix);
if (fixes.length > 0) {
	console.log("\nTop Recommended Fixes:");
	for (const c of fixes) {
		console.log(`  [${c.status.toUpperCase()}] ${c.title}: ${c.fix}`);
	}
}
