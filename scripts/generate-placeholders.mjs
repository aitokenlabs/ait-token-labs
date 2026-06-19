/**
 * Generates placeholder OG image and whitepaper PDF if missing.
 * Run: node scripts/generate-placeholders.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const publicDir = path.join(root, "public");
const ogPath = path.join(publicDir, "og-image.png");
const pdfPath = path.join(
  publicDir,
  "whitepaper",
  "ait-token-labs-whitepaper.pdf"
);

async function ensureWhitepaperPdf() {
  if (fs.existsSync(pdfPath)) {
    console.log("✓ Whitepaper PDF exists");
    return;
  }

  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const page = pdfDoc.addPage([612, 792]);
  const { height } = page.getSize();
  let y = height - 60;

  const lines = [
    { text: "AIT Token Labs", font: bold, size: 28 },
    { text: "Whitepaper (Placeholder)", font: font, size: 16 },
    { text: "", font: font, size: 12 },
    { text: "Token Name: AIT Token", font: font, size: 12 },
    { text: "Symbol: AIT", font: font, size: 12 },
    { text: "Chain: BNB Smart Chain (BSC)", font: font, size: 12 },
    { text: "Decimals: 18", font: font, size: 12 },
    { text: "Total Supply: 1,000,000,000", font: font, size: 12 },
    { text: "", font: font, size: 12 },
    {
      text: "Contract: 0x6C59a5453E610b76bC090B944FE8AF5A62eb733b",
      font: font,
      size: 11,
    },
    {
      text: "Pair: 0x949baa0ec4caa9a0f7c2d116193273d38795e686",
      font: font,
      size: 11,
    },
    { text: "", font: font, size: 12 },
    {
      text: "This is a placeholder PDF. View the full whitepaper online at:",
      font: font,
      size: 11,
    },
    { text: "https://aitokenlabs.xyz/whitepaper", font: font, size: 11 },
    { text: "", font: font, size: 12 },
    {
      text: "Replace public/whitepaper/ait-token-labs-whitepaper.pdf with the official document before launch.",
      font: font,
      size: 10,
    },
  ];

  for (const line of lines) {
    page.drawText(line.text, {
      x: 50,
      y,
      size: line.size,
      font: line.font,
      color: rgb(0.1, 0.1, 0.15),
    });
    y -= line.size + 8;
  }

  fs.mkdirSync(path.dirname(pdfPath), { recursive: true });
  const bytes = await pdfDoc.save();
  fs.writeFileSync(pdfPath, bytes);
  console.log("✓ Generated placeholder whitepaper PDF");
}

function ensureOgImageNote() {
  if (fs.existsSync(ogPath)) {
    console.log("✓ OG image exists");
    return;
  }
  console.log(
    "⚠ og-image.png missing — add public/og-image.png (1200×630) for social previews"
  );
}

ensureOgImageNote();
await ensureWhitepaperPdf();
