import type { ReactNode } from 'react';

export interface ParcelBrandItem {
  id: string;
  name: string;
  scope: string;
  services: string;
  renderLogo: () => ReactNode;
}

export function getParcelCarrierLogos(
  tr: (es: string, en: string) => string
): ParcelBrandItem[] {
  return [
    {
      id: 'fedex',
      name: 'FedEx',
      scope: tr('Express · Nacional · Internacional', 'Express · Domestic · International'),
      services: tr('ZPL 4×6" · PDF · Recolección programada', 'ZPL 4×6" · PDF · Scheduled pickup'),
      renderLogo: () => (
        <svg viewBox="0 0 132 38" className="h-7 w-auto" role="img" aria-label="FedEx">
          <text
            x="2"
            y="29"
            fontFamily="Plus Jakarta Sans, Arial Black, sans-serif"
            fontWeight="900"
            fontSize="30"
            letterSpacing="-1.4"
          >
            <tspan fill="#4D148C">Fed</tspan>
            <tspan fill="#FF6200">Ex</tspan>
          </text>
        </svg>
      ),
    },
    {
      id: 'estafeta',
      name: 'Estafeta',
      scope: tr('Terrestre · Día Siguiente · Cobertura MX', 'Ground · Next Day · MX Coverage'),
      services: tr('Validación CP · Zona extendida · Folio', 'Postal validation · Extended zone · Pickup ID'),
      renderLogo: () => (
        <svg viewBox="0 0 170 38" className="h-7 w-auto" role="img" aria-label="Estafeta">
          <path d="M4 27 L16 10 H36 L29 15 H18 L15 19 H26 L21 24 H11 L8 27 Z" fill="#C8102E" />
          <text
            x="39"
            y="27"
            fill="#111111"
            fontFamily="Plus Jakarta Sans, Arial, sans-serif"
            fontWeight="800"
            fontSize="24"
            letterSpacing="-0.7"
          >
            estafeta
          </text>
        </svg>
      ),
    },
    {
      id: 'dhl',
      name: 'DHL',
      scope: tr('Domestic · Worldwide Express · Prioritario', 'Domestic · Worldwide Express · Priority'),
      services: tr('Guías ZPL / PDF · Documentos · POD S3', 'ZPL / PDF labels · Documents · S3 POD'),
      renderLogo: () => (
        <svg viewBox="0 0 146 38" className="h-7 w-auto" role="img" aria-label="DHL">
          <rect x="0" y="4" width="146" height="30" rx="4" fill="#FFCC00" />
          <path d="M8 14 H22 M6 19 H20 M4 24 H18" stroke="#D40511" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M124 14 H138 M122 19 H136 M120 24 H134" stroke="#D40511" strokeWidth="2.2" strokeLinecap="round" />
          <text
            x="73"
            y="27"
            textAnchor="middle"
            fill="#D40511"
            fontFamily="Plus Jakarta Sans, Arial Black, sans-serif"
            fontWeight="900"
            fontSize="24"
            fontStyle="italic"
            letterSpacing="0.5"
          >
            DHL
          </text>
        </svg>
      ),
    },
  ];
}

/**
 * Logotipos vectoriales de paqueterías integradas en WiseShips (/login).
 */
export const PARCEL_CARRIER_LOGOS: ParcelBrandItem[] = getParcelCarrierLogos((es) => es);
