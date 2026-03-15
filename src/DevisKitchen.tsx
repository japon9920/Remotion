import React from "react";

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
  tableBg: "#f8fafc",
  rowAlt: "#eef2ff",
};

interface LineItem {
  num: number;
  description: string;
  detail: string;
  qty: string;
  unit: string;
  pu: number;
  total: number;
}

const items: LineItem[] = [
  {
    num: 1,
    description: "Protection et préparation du chantier",
    detail: "Protection des sols et équipements de cuisine dans la zone d'intervention",
    qty: "1",
    unit: "Forfait",
    pu: 90,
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
    pu: 60,
    total: 60,
  },
];

const totalHT = 530;
const tva = 53;
const totalTTC = 583;
const tvaRate = 10;

export const DevisKitchen: React.FC = () => {
  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        backgroundColor: COLORS.white,
        color: COLORS.text,
        width: 794,
        minHeight: 1123,
        padding: "40px 50px",
        boxSizing: "border-box",
        fontSize: 11,
        lineHeight: 1.5,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
          borderRadius: 12,
          padding: "28px 32px",
          marginBottom: 28,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          color: COLORS.white,
        }}
      >
        {/* Company Info */}
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 0.5, marginBottom: 6 }}>
            PHILIPPE BERNARD
          </div>
          <div style={{ fontSize: 12, opacity: 0.9, marginBottom: 2 }}>
            Construction d'autres bâtiments – 4120B
          </div>
          <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 2 }}>
            229 Rue Saint-Honoré, 75001 Paris
          </div>
          <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 2 }}>
            SIRET : 920 318 797 00015
          </div>
          <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 2 }}>
            N° TVA : FR07920318797
          </div>
          <div style={{ fontSize: 11, opacity: 0.8 }}>
            Forme juridique : SARL
          </div>
        </div>

        {/* Devis Badge */}
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              background: "rgba(255,255,255,0.18)",
              borderRadius: 10,
              padding: "16px 24px",
              border: "1.5px solid rgba(255,255,255,0.3)",
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 2 }}>DEVIS</div>
            <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>
              N° DEV-2026-001
            </div>
            <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>
              Date : 15/03/2026
            </div>
            <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>
              Validité : 30 jours
            </div>
          </div>
        </div>
      </div>

      {/* Client Info */}
      <div
        style={{
          display: "flex",
          gap: 20,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            flex: 1,
            background: COLORS.light,
            borderRadius: 10,
            padding: "16px 20px",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
            Émetteur
          </div>
          <div style={{ fontWeight: 600, fontSize: 13, color: COLORS.primary, marginBottom: 3 }}>
            Philippe Bernard
          </div>
          <div style={{ color: COLORS.muted, fontSize: 11 }}>229 Rue Saint-Honoré</div>
          <div style={{ color: COLORS.muted, fontSize: 11 }}>75001 Paris</div>
          <div style={{ color: COLORS.muted, fontSize: 11 }}>SIREN : 920 318 797</div>
        </div>

        <div
          style={{
            flex: 1,
            background: COLORS.light,
            borderRadius: 10,
            padding: "16px 20px",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, color: COLORS.muted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>
            Client / Chantier
          </div>
          <div style={{ fontWeight: 600, fontSize: 13, color: COLORS.primary, marginBottom: 3 }}>
            Restaurant Da Kika
          </div>
          <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 2 }}>
            Travaux – Cuisine du restaurant
          </div>
          <div
            style={{
              display: "inline-block",
              background: COLORS.accent,
              color: COLORS.white,
              borderRadius: 5,
              padding: "2px 8px",
              fontSize: 10,
              fontWeight: 600,
              marginTop: 4,
            }}
          >
            RÉNOVATION
          </div>
        </div>
      </div>

      {/* Object */}
      <div
        style={{
          background: COLORS.light,
          borderRadius: 8,
          padding: "10px 18px",
          marginBottom: 22,
          borderLeft: `4px solid ${COLORS.accent}`,
        }}
      >
        <span style={{ fontWeight: 700, color: COLORS.primary, fontSize: 12 }}>Objet : </span>
        <span style={{ fontSize: 12, color: COLORS.text }}>
          Travaux de remise en état du plafond de la cuisine – Restaurant Da Kika
        </span>
      </div>

      {/* Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "separate",
          borderSpacing: 0,
          borderRadius: 10,
          overflow: "hidden",
          border: `1px solid ${COLORS.border}`,
          marginBottom: 22,
          fontSize: 11,
        }}
      >
        {/* Table Header */}
        <thead>
          <tr
            style={{
              background: COLORS.primary,
              color: COLORS.white,
            }}
          >
            <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 700, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8, width: 28 }}>N°</th>
            <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 700, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8 }}>Désignation</th>
            <th style={{ padding: "10px 12px", textAlign: "center", fontWeight: 700, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8, width: 50 }}>Qté</th>
            <th style={{ padding: "10px 12px", textAlign: "center", fontWeight: 700, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8, width: 55 }}>Unité</th>
            <th style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8, width: 70 }}>P.U. HT</th>
            <th style={{ padding: "10px 12px", textAlign: "right", fontWeight: 700, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.8, width: 75 }}>Total HT</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr
              key={item.num}
              style={{
                background: index % 2 === 0 ? COLORS.white : COLORS.rowAlt,
              }}
            >
              <td
                style={{
                  padding: "12px 12px",
                  verticalAlign: "top",
                  borderBottom: `1px solid ${COLORS.border}`,
                }}
              >
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: COLORS.accent,
                    color: COLORS.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  {item.num}
                </div>
              </td>
              <td
                style={{
                  padding: "12px 12px",
                  verticalAlign: "top",
                  borderBottom: `1px solid ${COLORS.border}`,
                }}
              >
                <div style={{ fontWeight: 600, color: COLORS.primary, marginBottom: 3 }}>
                  {item.description}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 10, lineHeight: 1.4 }}>
                  {item.detail}
                </div>
              </td>
              <td
                style={{
                  padding: "12px 12px",
                  textAlign: "center",
                  verticalAlign: "top",
                  borderBottom: `1px solid ${COLORS.border}`,
                  fontWeight: 600,
                }}
              >
                {item.qty}
              </td>
              <td
                style={{
                  padding: "12px 12px",
                  textAlign: "center",
                  verticalAlign: "top",
                  borderBottom: `1px solid ${COLORS.border}`,
                  color: COLORS.muted,
                }}
              >
                {item.unit}
              </td>
              <td
                style={{
                  padding: "12px 12px",
                  textAlign: "right",
                  verticalAlign: "top",
                  borderBottom: `1px solid ${COLORS.border}`,
                }}
              >
                {item.unit === "Forfait"
                  ? "–"
                  : `${item.pu.toFixed(2)} €`}
              </td>
              <td
                style={{
                  padding: "12px 12px",
                  textAlign: "right",
                  verticalAlign: "top",
                  borderBottom: `1px solid ${COLORS.border}`,
                  fontWeight: 700,
                  color: COLORS.primary,
                }}
              >
                {item.total.toFixed(2)} €
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals + Notes */}
      <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 24 }}>
        {/* Notes */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              background: COLORS.light,
              borderRadius: 10,
              padding: "14px 18px",
              border: `1px solid ${COLORS.border}`,
              marginBottom: 14,
            }}
          >
            <div style={{ fontWeight: 700, color: COLORS.primary, marginBottom: 8, fontSize: 11 }}>
              Points clés des travaux
            </div>
            <div style={{ marginBottom: 6 }}>
              <div style={{ fontWeight: 600, color: COLORS.accent, fontSize: 10, marginBottom: 3 }}>
                ✔ INDISPENSABLE
              </div>
              <ul style={{ margin: 0, paddingLeft: 14, color: COLORS.text, fontSize: 10 }}>
                <li>Préparation du plafond (grattage + enduit)</li>
                <li>Reprise à l'enduit de lissage</li>
                <li>Peinture 2 couches spéciale cuisine</li>
              </ul>
            </div>
            <div>
              <div style={{ fontWeight: 600, color: COLORS.muted, fontSize: 10, marginBottom: 3 }}>
                ⚠ POINT DE VIGILANCE
              </div>
              <div style={{ fontSize: 10, color: COLORS.muted, lineHeight: 1.4 }}>
                Utilisation obligatoire d'une peinture lessivable ou spéciale pièces humides adaptée aux environnements cuisine de restaurant.
              </div>
            </div>
          </div>

          <div
            style={{
              background: "#fff7ed",
              borderRadius: 8,
              padding: "10px 14px",
              border: "1px solid #fed7aa",
              fontSize: 10,
              color: "#92400e",
            }}
          >
            <strong>Remarque :</strong> Protection et nettoyage peuvent être intégrés dans un forfait global selon conditions du chantier.
          </div>
        </div>

        {/* Totals */}
        <div
          style={{
            width: 230,
            background: COLORS.light,
            borderRadius: 10,
            padding: "16px 18px",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12 }}>
            <span style={{ color: COLORS.muted }}>Total HT</span>
            <span style={{ fontWeight: 600 }}>{totalHT.toFixed(2)} €</span>
          </div>
          <div
            style={{
              height: 1,
              background: COLORS.border,
              marginBottom: 8,
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12 }}>
            <span style={{ color: COLORS.muted }}>TVA {tvaRate}%</span>
            <span style={{ fontWeight: 600 }}>{tva.toFixed(2)} €</span>
          </div>
          <div
            style={{
              height: 1,
              background: COLORS.border,
              marginBottom: 12,
            }}
          />
          <div
            style={{
              background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`,
              borderRadius: 8,
              padding: "12px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              color: COLORS.white,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 700 }}>TOTAL TTC</span>
            <span style={{ fontSize: 18, fontWeight: 800 }}>{totalTTC.toFixed(2)} €</span>
          </div>
          <div
            style={{
              background: COLORS.successBg,
              borderRadius: 6,
              padding: "6px 10px",
              marginTop: 10,
              textAlign: "center",
              fontSize: 10,
              color: COLORS.success,
              fontWeight: 600,
            }}
          >
            TVA 10% – Travaux de rénovation
          </div>
        </div>
      </div>

      {/* Conditions */}
      <div
        style={{
          background: COLORS.light,
          borderRadius: 10,
          padding: "14px 18px",
          border: `1px solid ${COLORS.border}`,
          marginBottom: 22,
          fontSize: 10,
          color: COLORS.muted,
        }}
      >
        <div style={{ fontWeight: 700, color: COLORS.primary, marginBottom: 6, fontSize: 11 }}>
          Conditions générales
        </div>
        <div style={{ display: "flex", gap: 30 }}>
          <div>
            <strong>Paiement :</strong> 30% à la commande, solde à la fin des travaux
          </div>
          <div>
            <strong>Délai d'exécution :</strong> À convenir après acceptation
          </div>
          <div>
            <strong>Validité :</strong> 30 jours à compter de la date d'émission
          </div>
        </div>
      </div>

      {/* Signature */}
      <div style={{ display: "flex", justifyContent: "space-between", gap: 20, marginBottom: 28 }}>
        <div
          style={{
            flex: 1,
            border: `1px dashed ${COLORS.border}`,
            borderRadius: 10,
            padding: "16px 18px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 10, color: COLORS.muted, fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
            Signature du prestataire
          </div>
          <div style={{ fontSize: 10, color: COLORS.muted, marginBottom: 40 }}>Philippe Bernard</div>
          <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 6, fontSize: 9, color: COLORS.muted }}>
            Date et signature
          </div>
        </div>
        <div
          style={{
            flex: 1,
            border: `1px dashed ${COLORS.border}`,
            borderRadius: 10,
            padding: "16px 18px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 10, color: COLORS.muted, fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
            Bon pour accord – Client
          </div>
          <div style={{ fontSize: 10, color: COLORS.muted, marginBottom: 40 }}>
            Signature précédée de la mention « Bon pour accord »
          </div>
          <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 6, fontSize: 9, color: COLORS.muted }}>
            Date et signature
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: `2px solid ${COLORS.border}`,
          paddingTop: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 9,
          color: COLORS.muted,
        }}
      >
        <div>
          <strong style={{ color: COLORS.primary }}>Philippe Bernard – SARL</strong>
          {" · "}229 Rue Saint-Honoré, 75001 Paris
        </div>
        <div>
          SIRET 920 318 797 00015 · TVA FR07920318797 · APE 4120B
        </div>
        <div>Page 1/1</div>
      </div>
    </div>
  );
};
