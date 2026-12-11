export type TaxPersonType = 'moral' | 'fisica';

export type CheckState = 'idle' | 'pass' | 'fail';

export interface RfcCheckItem {
  id: 'length' | 'prefix' | 'date' | 'homoclave';
  label: string;
  detail: string;
  state: CheckState;
}

export interface RfcValidationResult {
  normalized: string;
  expectedLength: number;
  taxType: TaxPersonType;
  isComplete: boolean;
  isValidStructure: boolean;
  isValidChecksum: boolean;
  isGenericSat: boolean;
  parsedDateLabel: string | null;
  statusLabel: string;
  helperMessage: string;
  checks: RfcCheckItem[];
}

const SAT_DICT: Record<string, number> = {
  '0': 0,
  '1': 1,
  '2': 2,
  '3': 3,
  '4': 4,
  '5': 5,
  '6': 6,
  '7': 7,
  '8': 8,
  '9': 9,
  A: 10,
  B: 11,
  C: 12,
  D: 13,
  E: 14,
  F: 15,
  G: 16,
  H: 17,
  I: 18,
  J: 19,
  K: 20,
  L: 21,
  M: 22,
  N: 23,
  '&': 24,
  O: 25,
  P: 26,
  Q: 27,
  R: 28,
  S: 29,
  T: 30,
  U: 31,
  V: 32,
  W: 33,
  X: 34,
  Y: 35,
  Z: 36,
  ' ': 37,
  Ñ: 38,
};

const MONTHS_ES = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
];

const MONTHS_EN = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function sanitizeRfcInput(raw: string, maxLen: number): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9&Ñ]/g, '')
    .slice(0, maxLen);
}

function validateSatDate(
  yyStr: string,
  mmStr: string,
  ddStr: string,
  lang: 'es' | 'en' = 'es'
): { valid: boolean; label: string | null } {
  const yy = Number(yyStr);
  const mm = Number(mmStr);
  const dd = Number(ddStr);
  if (!Number.isInteger(yy) || !Number.isInteger(mm) || !Number.isInteger(dd)) {
    return { valid: false, label: null };
  }
  if (mm < 1 || mm > 12 || dd < 1 || dd > 31) {
    return { valid: false, label: null };
  }
  const currentYY = new Date().getFullYear() % 100;
  const fullYear = yy <= currentYY ? 2000 + yy : 1900 + yy;
  const testDate = new Date(fullYear, mm - 1, dd);
  const matches =
    testDate.getFullYear() === fullYear &&
    testDate.getMonth() === mm - 1 &&
    testDate.getDate() === dd;

  if (!matches) {
    return { valid: false, label: null };
  }
  const months = lang === 'en' ? MONTHS_EN : MONTHS_ES;
  return {
    valid: true,
    label: `${String(dd).padStart(2, '0')} ${months[mm - 1]} ${fullYear}`,
  };
}

function verifySatMod11(rfc: string, taxType: TaxPersonType): boolean {
  const padded = taxType === 'moral' ? ` ${rfc}` : rfc;
  if (padded.length !== 13) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const ch = padded[i];
    const val = SAT_DICT[ch];
    if (val === undefined) return false;
    sum += val * (13 - i);
  }
  const mod = sum % 11;
  const expected = mod === 0 ? '0' : 11 - mod === 10 ? 'A' : String(11 - mod);
  return padded[12] === expected;
}

export function validateRfcRealtime(
  rawValue: string,
  taxType: TaxPersonType,
  lang: 'es' | 'en' = 'es'
): RfcValidationResult {
  const isEn = lang === 'en';
  const expectedLength = taxType === 'moral' ? 12 : 13;
  const prefixLen = taxType === 'moral' ? 3 : 4;
  const normalized = sanitizeRfcInput(rawValue, expectedLength);
  const len = normalized.length;

  const isGenericSat = normalized === 'XAXX010101000' || normalized === 'XEXX010101000';

  const lengthState: CheckState =
    len === 0 ? 'idle' : len === expectedLength ? 'pass' : 'fail';

  const prefixSlice = normalized.slice(0, prefixLen);
  const prefixRegex = new RegExp(`^[A-Z&Ñ]{${prefixLen}}$`);
  let prefixState: CheckState = 'idle';
  if (len > 0) {
    if (len < prefixLen) {
      prefixState = /^[A-Z&Ñ]+$/.test(prefixSlice) ? 'idle' : 'fail';
    } else {
      prefixState = prefixRegex.test(prefixSlice) ? 'pass' : 'fail';
    }
  }

  const dateStart = prefixLen;
  const dateSlice = normalized.slice(dateStart, dateStart + 6);
  let dateState: CheckState = 'idle';
  let parsedDateLabel: string | null = null;
  if (len > dateStart) {
    if (dateSlice.length < 6) {
      dateState = /^\d+$/.test(dateSlice) ? 'idle' : 'fail';
    } else if (!/^\d{6}$/.test(dateSlice)) {
      dateState = 'fail';
    } else {
      const dateCheck = validateSatDate(
        dateSlice.slice(0, 2),
        dateSlice.slice(2, 4),
        dateSlice.slice(4, 6),
        lang
      );
      dateState = dateCheck.valid ? 'pass' : 'fail';
      parsedDateLabel = dateCheck.label;
    }
  }

  const homoStart = dateStart + 6;
  const homoSlice = normalized.slice(homoStart, expectedLength);
  let homoState: CheckState = 'idle';
  let isValidChecksum = false;
  if (len > homoStart) {
    if (homoSlice.length < 3) {
      homoState = /^[A-Z0-9]+$/.test(homoSlice) ? 'idle' : 'fail';
    } else if (/^[A-Z0-9]{2}[0-9A]$/.test(homoSlice)) {
      homoState = 'pass';
      if (len === expectedLength) {
        isValidChecksum = verifySatMod11(normalized, taxType);
      }
    } else {
      homoState = 'fail';
    }
  }

  const isComplete = len === expectedLength;
  const isValidStructure =
    lengthState === 'pass' &&
    prefixState === 'pass' &&
    dateState === 'pass' &&
    homoState === 'pass' &&
    !isGenericSat;

  let statusLabel = isEn
    ? taxType === 'moral'
      ? 'Entity · 12 chars'
      : 'Individual · 13 chars'
    : taxType === 'moral'
      ? 'Moral · 12 chars'
      : 'Física · 13 chars';
  let helperMessage = isEn
    ? taxType === 'moral'
      ? 'SAT Entity format: 3 letters + date (YYMMDD) + 3-char homoclave.'
      : 'SAT Individual format: 4 letters + date (YYMMDD) + 3-char homoclave.'
    : taxType === 'moral'
      ? 'Formato SAT Moral: 3 letras + fecha (AAMMDD) + 3 de homoclave.'
      : 'Formato SAT Física: 4 letras + fecha (AAMMDD) + 3 de homoclave.';

  if (len > 0) {
    if (isGenericSat) {
      statusLabel = isEn ? 'Generic RFC' : 'RFC genérico';
      helperMessage = isEn
        ? 'Use your company or taxpayer real RFC to enable CFDI 4.0 invoicing.'
        : 'Usa el RFC real de tu empresa o contribuyente para habilitar CFDI 4.0.';
    } else if (prefixState === 'fail') {
      statusLabel = isEn ? 'Prefix error' : 'Error en prefijo';
      helperMessage = isEn
        ? `For ${taxType === 'moral' ? 'Legal Entity' : 'Individual'}, start with ${prefixLen} valid letters.`
        : `Para Persona ${taxType === 'moral' ? 'Moral' : 'Física'} debe iniciar con ${prefixLen} letras válidas.`;
    } else if (dateState === 'fail') {
      statusLabel = isEn ? 'Invalid date' : 'Fecha inválida';
      helperMessage = isEn
        ? 'The 6 digits after the prefix must be a valid date (YYMMDD).'
        : 'Los 6 dígitos posteriores al prefijo deben ser una fecha válida (AAMMDD).';
    } else if (homoState === 'fail') {
      statusLabel = isEn ? 'Invalid homoclave' : 'Homoclave inválida';
      helperMessage = isEn
        ? 'The last 3 characters must be alphanumeric and end with a digit or "A".'
        : 'Los últimos 3 caracteres deben ser alfanuméricos y terminar en dígito o "A".';
    } else if (!isComplete) {
      statusLabel = isEn ? `${expectedLength - len} chars left` : `Faltan ${expectedLength - len} chars`;
      helperMessage = isEn
        ? `Complete all ${expectedLength} characters for ${taxType === 'moral' ? 'Legal Entity' : 'Individual'} RFC.`
        : `Completa los ${expectedLength} caracteres del RFC de Persona ${taxType === 'moral' ? 'Moral' : 'Física'}.`;
    } else if (isValidStructure) {
      statusLabel = isEn
        ? isValidChecksum
          ? 'SAT Verified ✓'
          : 'Valid SAT structure'
        : isValidChecksum
          ? 'Verificado SAT ✓'
          : 'Estructura SAT válida';
      helperMessage = isEn
        ? isValidChecksum
          ? `Valid SAT check digit (${parsedDateLabel}) · Ready for CFDI 4.0 invoicing.`
          : `Valid SAT structure (${parsedDateLabel}) · Ready for file vault & CFDI 4.0.`
        : isValidChecksum
          ? `Dígito verificador SAT válido (${parsedDateLabel}) · Listo para facturación CFDI 4.0.`
          : `Estructura SAT válida (${parsedDateLabel}) · Listo para expediente y CFDI 4.0.`;
    }
  }

  return {
    normalized,
    expectedLength,
    taxType,
    isComplete,
    isValidStructure,
    isValidChecksum,
    isGenericSat,
    parsedDateLabel,
    statusLabel,
    helperMessage,
    checks: [
      {
        id: 'length',
        label: isEn ? `Length (${expectedLength})` : `Longitud (${expectedLength})`,
        detail: `${len}/${expectedLength}`,
        state: lengthState,
      },
      {
        id: 'prefix',
        label: isEn ? `Prefix (${prefixLen} letters)` : `Prefijo (${prefixLen} letras)`,
        detail: prefixSlice || (taxType === 'moral' ? 'ABC' : 'ABCD'),
        state: prefixState,
      },
      {
        id: 'date',
        label: isEn ? 'Date (YYMMDD)' : 'Fecha (AAMMDD)',
        detail: parsedDateLabel || (dateSlice || (isEn ? 'YYMMDD' : 'AAMMDD')),
        state: dateState,
      },
      {
        id: 'homoclave',
        label: isValidChecksum ? (isEn ? 'SAT Mod 11 ✓' : 'SAT Mód. 11 ✓') : isEn ? 'SAT Homoclave' : 'Homoclave SAT',
        detail: homoSlice || 'XXX',
        state: homoState,
      },
    ],
  };
}
