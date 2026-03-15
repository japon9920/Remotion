/**
 * Renders the devis HTML file to PDF.
 *
 * Uses wkhtmltopdf if available, otherwise falls back to puppeteer-core + Chrome.
 * Run: node scripts/render-pdf.js
 */

const { execSync, spawnSync } = require("child_process");
const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

const htmlPath = path.resolve(__dirname, "../out/devis-cuisine-dakika.html");
const pdfPath = path.resolve(__dirname, "../out/devis-cuisine-dakika.pdf");

function hasCommand(cmd) {
  try {
    execSync(`which ${cmd}`, { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

async function renderWithPuppeteer() {
  const chromePaths = [
    "/usr/bin/chromium-browser",
    "/usr/bin/chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    process.env.CHROME_PATH,
  ].filter(Boolean);

  const executablePath = chromePaths.find((p) => p && fs.existsSync(p));
  if (!executablePath) {
    throw new Error("Chrome/Chromium not found. Install chromium-browser or wkhtmltopdf.");
  }

  const browser = await puppeteer.launch({
    executablePath,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.goto(`file://${htmlPath}`, { waitUntil: "networkidle0" });
  await page.pdf({
    path: pdfPath,
    format: "A4",
    printBackground: true,
    margin: { top: "0", right: "0", bottom: "0", left: "0" },
  });
  await browser.close();
}

async function main() {
  if (!fs.existsSync(htmlPath)) {
    console.error("HTML not found. Run: node scripts/export-html.js first");
    process.exit(1);
  }

  if (hasCommand("wkhtmltopdf")) {
    const xvfb = hasCommand("xvfb-run") ? "xvfb-run " : "";
    const result = spawnSync(
      "sh",
      ["-c", `${xvfb}wkhtmltopdf --page-size A4 --margin-top 0 --margin-bottom 0 --margin-left 0 --margin-right 0 --enable-local-file-access "${htmlPath}" "${pdfPath}"`],
      { stdio: "inherit" }
    );
    if (result.status !== 0) process.exit(result.status);
  } else {
    await renderWithPuppeteer();
  }

  console.log(`\n✅ PDF généré : ${pdfPath}`);
}

main().catch((err) => {
  console.error("Erreur :", err.message);
  process.exit(1);
});
