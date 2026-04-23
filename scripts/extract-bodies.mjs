import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const base = path.join(__dirname, "..", "..", "gym_mirror_archive_temp", "spartan.wingsts.com");
const outDir = path.join(__dirname, "..", "content");

function extractBody(file) {
  const s = fs.readFileSync(file, "utf8");
  const start = s.indexOf("<body>");
  const end = s.indexOf('<script src="js/jquery');
  if (start === -1 || end === -1) {
    throw new Error(`Could not parse body: ${file}`);
  }
  let body = s.slice(start + 6, end).trim();
  body = body.replace(/src="images\//g, 'src="/images/');
  body = body.replace(/href="index-2\.html"/g, 'href="/"');
  body = body.replace(/href="index\.html"/g, 'href="/"');
  body = body.replace(/href="index-v2\.html"/g, 'href="/home-two"');
  return body;
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "home-one-body.html"), extractBody(path.join(base, "index.html")));
fs.writeFileSync(path.join(outDir, "home-two-body.html"), extractBody(path.join(base, "index-v2.html")));
console.log("Wrote bodies to", outDir);
