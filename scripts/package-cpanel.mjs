// Builds an upload-ready folder (and zip) for cPanel "Setup Node.js App".
// Run with:  npm run build:cpanel   → deploy/reapecks-cpanel/  +  deploy/reapecks-cpanel.zip
// See DEPLOY.md for the upload steps.
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");
const outDir = path.join(root, "deploy", "reapecks-cpanel");
const zip = path.join(root, "deploy", "reapecks-cpanel.zip");

if (!fs.existsSync(path.join(standalone, "server.js"))) {
  console.error('No .next/standalone/server.js — run "next build" first (output: "standalone" must be set in next.config.ts).');
  process.exit(1);
}

fs.rmSync(path.join(root, "deploy"), { recursive: true, force: true });
fs.cpSync(standalone, outDir, { recursive: true });
// standalone leaves these out on purpose: static assets + /public
fs.cpSync(path.join(root, ".next", "static"), path.join(outDir, ".next", "static"), { recursive: true });
fs.cpSync(path.join(root, "public"), path.join(outDir, "public"), { recursive: true });

// cPanel "Application Manager" (Passenger, WHM servers without CloudLinux) starts app.js by default;
// "Setup Node.js App" (CloudLinux) can use either. Both end up running Next's server.js.
fs.writeFileSync(path.join(outDir, "app.js"), '// Entry point for Phusion Passenger / cPanel - runs the Next.js standalone server.\nrequire("./server.js");\n');

// Secrets never go in the upload — set them as environment variables in cPanel instead.
for (const f of fs.readdirSync(outDir)) if (f.startsWith(".env")) fs.rmSync(path.join(outDir, f));

try {
  if (process.platform === "win32") execSync(`tar -a -c -f "${zip}" -C "${outDir}" .`, { stdio: "inherit" });
  else execSync(`cd "${outDir}" && zip -qr "${zip}" .`, { stdio: "inherit", shell: "/bin/sh" });
  console.log(`\n✔ Ready to upload: ${path.relative(root, zip)}`);
} catch {
  console.log(`\n✔ Ready: ${path.relative(root, outDir)}  (zip it yourself — automatic zip failed)`);
}
