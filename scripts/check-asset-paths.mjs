// Fails if a file path used in the code or content does not exist in public/ with the exact same letter case.
// Windows ignores case, GitHub Pages does not, so this catches images that only break once deployed.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const walk = (dir) =>
	fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
		entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]
	);

const publicFiles = new Set(
	walk(path.join(root, "public")).map((file) => "/" + path.relative(path.join(root, "public"), file).split(path.sep).join("/"))
);

const sources = ["app", "lib", "content"].flatMap((dir) => walk(path.join(root, dir))).filter((file) => /\.(tsx?|md)$/.test(file));
const assetPath = /["'(\s:](\/[^"'()\s]+\.(?:png|jpe?g|webp|gif|svg|avif|pdf|mp4))(?=["')\s]|$)/gim;

const missing = [];
for (const file of sources) {
	// Ignore commented-out code: /* ... */ blocks and // line comments
	const text = fs.readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
	for (const [, asset] of text.matchAll(assetPath)) {
		if (!publicFiles.has(asset)) missing.push(`${path.relative(root, file)}: ${asset}`);
	}
}

if (missing.length) {
	console.error(`Missing or wrong-case files in public/:\n  ${missing.join("\n  ")}`);
	process.exit(1);
}
console.log(`Asset paths OK (${sources.length} files checked).`);
