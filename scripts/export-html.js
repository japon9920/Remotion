/**
 * Exports the DevisKitchen component as a standalone HTML file
 * that can be printed as PDF from any browser using Ctrl+P / Print to PDF.
 *
 * Run: node scripts/export-html.js
 */

const fs = require("fs");
const path = require("path");

const COLORS = {
  primary: "#1a3a6b",
  accent: "#2563eb",
  light: "#f0f4ff",
  border: "#cbd5e1",
  text: "#1e293b",
  muted: "#64748b",
  white: "#ffffff",
  success: "#15803d",
  successBg: "#dcfce7",
  rowAlt: "#eef2ff",
};

const items = [
  {
    num: 1,
    description: "Protection et préparation du chantier",
    detail: "Protection des sols et équipements de cuisine dans la zone d'intervention",
    qty: "1",
    unit: "Forfait",
    pu: null,
    total: 90,
  },
  {
    num: 2,
    description: "Préparation du plafond existant",
    detail: "Grattage, nettoyage et préparation du support avant reprise",
    qty: "4",
    unit: "m²",
    pu: 15,
    total: 60,
  },
  {
    num: 3,
    description: "Reprise du plafond à l'enduit",
    detail: "Application d'enduit de rebouchage et de lissage sur plafond",
    qty: "4",
    unit: "m²",
    pu: 35,
    total: 140,
  },
  {
    num: 4,
    description: "Ponçage et préparation avant peinture",
    detail: "Ponçage et finition du support avant mise en peinture",
    qty: "4",
    unit: "m²",
    pu: 10,
    total: 40,
  },
  {
    num: 5,
    description: "Mise en peinture du plafond",
    detail: "Application de peinture professionnelle spéciale cuisine – 2 couches",
    qty: "4",
    unit: "m²",
    pu: 35,
    total: 140,
  },
  {
    num: 6,
    description: "Nettoyage de fin de chantier",
    detail: "Nettoyage de la zone et évacuation des déchets",
    qty: "1",
    unit: "Forfait",
    pu: null,
    total: 60,
  },
];

const rowsHtml = items
  .map(
    (item, index) => `
    <tr style="background:${index % 2 === 0 ? "#ffffff" : COLORS.rowAlt}">
      <td style="padding:12px;vertical-align:top;border-bottom:1px solid ${COLORS.border}">
        <div style="width:22px;height:22px;border-radius:50%;background:${COLORS.accent};color:#fff;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;text-align:center;line-height:22px">${item.num}</div>
      </td>
      <td style="padding:12px;vertical-align:top;border-bottom:1px solid ${COLORS.border}">
        <div style="font-weight:600;color:${COLORS.primary};margin-bottom:3px">${item.description}</div>
        <div style="color:${COLORS.muted};font-size:10px;line-height:1.4">${item.detail}</div>
      </td>
      <td style="padding:12px;text-align:center;vertical-align:top;border-bottom:1px solid ${COLORS.border};font-weight:600">${item.qty}</td>
      <td style="padding:12px;text-align:center;vertical-align:top;border-bottom:1px solid ${COLORS.border};color:${COLORS.muted}">${item.unit}</td>
      <td style="padding:12px;text-align:right;vertical-align:top;border-bottom:1px solid ${COLORS.border}">${item.pu ? item.pu.toFixed(2) + " €" : "–"}</td>
      <td style="padding:12px;text-align:right;vertical-align:top;border-bottom:1px solid ${COLORS.border};font-weight:700;color:${COLORS.primary}">${item.total.toFixed(2)} €</td>
    </tr>`
  )
  .join("");

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Devis – Travaux cuisine Restaurant Da Kika</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 11px;
      color: ${COLORS.text};
      background: #e5e7eb;
    }
    .page {
      width: 794px;
      min-height: 1123px;
      margin: 20px auto;
      background: #fff;
      padding: 40px 50px;
      box-shadow: 0 4px 32px rgba(0,0,0,0.12);
      border-radius: 4px;
    }
    @media print {
      body { background: #fff; }
      .page { margin: 0; box-shadow: none; border-radius: 0; }
      @page { size: A4; margin: 0; }
    }
    table { border-collapse: separate; border-spacing: 0; }
  </style>
</head>
<body>
<div class="page">

  <!-- HEADER -->
  <div style="background:linear-gradient(135deg,${COLORS.primary} 0%,${COLORS.accent} 100%);border-radius:12px;padding:28px 32px;margin-bottom:28px;display:flex;justify-content:space-between;align-items:flex-start;color:#fff">
    <div>
      <div style="font-size:22px;font-weight:700;letter-spacing:0.5px;margin-bottom:6px">PHILIPPE BERNARD</div>
      <div style="font-size:12px;opacity:.9;margin-bottom:2px">Construction d'autres bâtiments – 4120B</div>
      <div style="font-size:11px;opacity:.8;margin-bottom:2px">229 Rue Saint-Honoré, 75001 Paris</div>
      <div style="font-size:11px;opacity:.8;margin-bottom:2px">SIRET : 920 318 797 00015</div>
      <div style="font-size:11px;opacity:.8;margin-bottom:2px">N° TVA : FR07920318797</div>
      <div style="font-size:11px;opacity:.8">Forme juridique : SARL</div>
    </div>
    <div style="text-align:right">
      <div style="background:rgba(255,255,255,0.18);border-radius:10px;padding:16px 24px;border:1.5px solid rgba(255,255,255,0.3)">
        <div style="font-size:24px;font-weight:800;letter-spacing:2px">DEVIS</div>
        <div style="font-size:12px;opacity:.85;margin-top:4px">N° DEV-2026-001</div>
        <div style="font-size:11px;opacity:.75;margin-top:2px">Date : 15/03/2026</div>
        <div style="font-size:11px;opacity:.75;margin-top:2px">Validité : 30 jours</div>
      </div>
    </div>
  </div>

  <!-- CLIENT / EMETTEUR -->
  <div style="display:flex;gap:20px;margin-bottom:28px">
    <div style="flex:1;background:${COLORS.light};border-radius:10px;padding:16px 20px;border:1px solid ${COLORS.border}">
      <div style="font-size:10px;font-weight:700;color:${COLORS.muted};text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Émetteur</div>
      <div style="font-weight:600;font-size:13px;color:${COLORS.primary};margin-bottom:3px">Philippe Bernard</div>
      <div style="color:${COLORS.muted};font-size:11px">229 Rue Saint-Honoré</div>
      <div style="color:${COLORS.muted};font-size:11px">75001 Paris</div>
      <div style="color:${COLORS.muted};font-size:11px">SIREN : 920 318 797</div>
    </div>
    <div style="flex:1;background:${COLORS.light};border-radius:10px;padding:16px 20px;border:1px solid ${COLORS.border}">
      <div style="font-size:10px;font-weight:700;color:${COLORS.muted};text-transform:uppercase;letter-spacing:1px;margin-bottom:8px">Client / Chantier</div>
      <div style="font-weight:600;font-size:13px;color:${COLORS.primary};margin-bottom:3px">Restaurant Da Kika</div>
      <div style="color:${COLORS.muted};font-size:11px;margin-bottom:4px">Travaux – Cuisine du restaurant</div>
      <div style="display:inline-block;background:${COLORS.accent};color:#fff;border-radius:5px;padding:2px 8px;font-size:10px;font-weight:600">RÉNOVATION</div>
    </div>
  </div>

  <!-- OBJET -->
  <div style="background:${COLORS.light};border-radius:8px;padding:10px 18px;margin-bottom:22px;border-left:4px solid ${COLORS.accent}">
    <span style="font-weight:700;color:${COLORS.primary};font-size:12px">Objet : </span>
    <span style="font-size:12px">Travaux de remise en état du plafond de la cuisine – Restaurant Da Kika</span>
  </div>

  <!-- TABLE -->
  <table style="width:100%;border-collapse:separate;border-spacing:0;border-radius:10px;overflow:hidden;border:1px solid ${COLORS.border};margin-bottom:22px;font-size:11px">
    <thead>
      <tr style="background:${COLORS.primary};color:#fff">
        <th style="padding:10px 12px;text-align:left;font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:.8px;width:28px">N°</th>
        <th style="padding:10px 12px;text-align:left;font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:.8px">Désignation</th>
        <th style="padding:10px 12px;text-align:center;font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:.8px;width:50px">Qté</th>
        <th style="padding:10px 12px;text-align:center;font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:.8px;width:55px">Unité</th>
        <th style="padding:10px 12px;text-align:right;font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:.8px;width:70px">P.U. HT</th>
        <th style="padding:10px 12px;text-align:right;font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:.8px;width:75px">Total HT</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <!-- NOTES + TOTALS -->
  <div style="display:flex;gap:20px;align-items:flex-start;margin-bottom:24px">
    <!-- Notes -->
    <div style="flex:1">
      <div style="background:${COLORS.light};border-radius:10px;padding:14px 18px;border:1px solid ${COLORS.border};margin-bottom:14px">
        <div style="font-weight:700;color:${COLORS.primary};margin-bottom:8px;font-size:11px">Points clés des travaux</div>
        <div style="margin-bottom:8px">
          <div style="font-weight:600;color:${COLORS.accent};font-size:10px;margin-bottom:4px">✔ INDISPENSABLE</div>
          <ul style="margin:0;padding-left:14px;color:${COLORS.text};font-size:10px">
            <li>Préparation du plafond (grattage + enduit)</li>
            <li>Reprise à l'enduit de lissage</li>
            <li>Peinture 2 couches spéciale cuisine</li>
          </ul>
        </div>
        <div>
          <div style="font-weight:600;color:${COLORS.muted};font-size:10px;margin-bottom:4px">⚠ POINT DE VIGILANCE</div>
          <div style="font-size:10px;color:${COLORS.muted};line-height:1.4">Utilisation obligatoire d'une peinture lessivable ou spéciale pièces humides adaptée aux environnements cuisine de restaurant.</div>
        </div>
      </div>
      <div style="background:#fff7ed;border-radius:8px;padding:10px 14px;border:1px solid #fed7aa;font-size:10px;color:#92400e">
        <strong>Remarque :</strong> Protection et nettoyage peuvent être intégrés dans un forfait global selon conditions du chantier.
      </div>
    </div>

    <!-- Totals -->
    <div style="width:230px;background:${COLORS.light};border-radius:10px;padding:16px 18px;border:1px solid ${COLORS.border}">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:12px">
        <span style="color:${COLORS.muted}">Total HT</span>
        <span style="font-weight:600">530,00 €</span>
      </div>
      <hr style="border:none;border-top:1px solid ${COLORS.border};margin-bottom:8px"/>
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:12px">
        <span style="color:${COLORS.muted}">TVA 10%</span>
        <span style="font-weight:600">53,00 €</span>
      </div>
      <hr style="border:none;border-top:1px solid ${COLORS.border};margin-bottom:12px"/>
      <div style="background:linear-gradient(135deg,${COLORS.primary} 0%,${COLORS.accent} 100%);border-radius:8px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;color:#fff">
        <span style="font-size:13px;font-weight:700">TOTAL TTC</span>
        <span style="font-size:18px;font-weight:800">583,00 €</span>
      </div>
      <div style="background:${COLORS.successBg};border-radius:6px;padding:6px 10px;margin-top:10px;text-align:center;font-size:10px;color:${COLORS.success};font-weight:600">
        TVA 10% – Travaux de rénovation
      </div>
    </div>
  </div>

  <!-- CONDITIONS -->
  <div style="background:${COLORS.light};border-radius:10px;padding:14px 18px;border:1px solid ${COLORS.border};margin-bottom:22px;font-size:10px;color:${COLORS.muted}">
    <div style="font-weight:700;color:${COLORS.primary};margin-bottom:6px;font-size:11px">Conditions générales</div>
    <div style="display:flex;gap:30px">
      <div><strong>Paiement :</strong> 30% à la commande, solde à la fin des travaux</div>
      <div><strong>Délai d'exécution :</strong> À convenir après acceptation</div>
      <div><strong>Validité :</strong> 30 jours à compter de la date d'émission</div>
    </div>
  </div>

  <!-- SIGNATURES -->
  <div style="display:flex;justify-content:space-between;gap:20px;margin-bottom:28px">
    <div style="flex:1;border:1px dashed ${COLORS.border};border-radius:10px;padding:16px 18px;text-align:center">
      <div style="font-size:10px;color:${COLORS.muted};font-weight:600;margin-bottom:4px;text-transform:uppercase;letter-spacing:.5px">Signature du prestataire</div>
      <div style="font-size:10px;color:${COLORS.muted};margin-bottom:50px">Philippe Bernard</div>
      <div style="border-top:1px solid ${COLORS.border};padding-top:6px;font-size:9px;color:${COLORS.muted}">Date et signature</div>
    </div>
    <div style="flex:1;border:1px dashed ${COLORS.border};border-radius:10px;padding:16px 18px;text-align:center">
      <div style="font-size:10px;color:${COLORS.muted};font-weight:600;margin-bottom:4px;text-transform:uppercase;letter-spacing:.5px">Bon pour accord – Client</div>
      <div style="font-size:10px;color:${COLORS.muted};margin-bottom:50px">Signature précédée de la mention « Bon pour accord »</div>
      <div style="border-top:1px solid ${COLORS.border};padding-top:6px;font-size:9px;color:${COLORS.muted}">Date et signature</div>
    </div>
  </div>

  <!-- FOOTER -->
  <div style="border-top:2px solid ${COLORS.border};padding-top:14px;display:flex;justify-content:space-between;align-items:center;font-size:9px;color:${COLORS.muted}">
    <div><strong style="color:${COLORS.primary}">Philippe Bernard – SARL</strong> · 229 Rue Saint-Honoré, 75001 Paris</div>
    <div>SIRET 920 318 797 00015 · TVA FR07920318797 · APE 4120B</div>
    <div>Page 1/1</div>
  </div>

</div>
</body>
</html>`;

const outPath = path.join(__dirname, "../out/devis-cuisine-dakika.html");
fs.writeFileSync(outPath, html, "utf8");
console.log(`✅ HTML export généré : ${outPath}`);
console.log("   → Ouvrez ce fichier dans Chrome/Edge et faites Ctrl+P > Enregistrer en PDF");
