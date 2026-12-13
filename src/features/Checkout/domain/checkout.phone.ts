export const COUNTRY_CODES = [
  { code: "+62", country: "Indonesia" },
  { code: "+60", country: "Malaysia" },
  { code: "+65", country: "Singapore" },
  { code: "+61", country: "Australia" },
  { code: "+81", country: "Japan" },
  { code: "+1", country: "United States" },
];
export const DEFAULT_CODE = COUNTRY_CODES[0].code;

export const MIN_PHONE_DIGITS = 8;
/** An international number has at most 15 digits, country code included. */
export const maxPhoneDigits = (code: string) => 15 - (code.length - 1);

/**
 * Separates a typed, pasted or saved number into country code and local digits.
 * A leading 0 is dropped, because the country code replaces it.
 */
export function splitPhone(value: string, fallbackCode = DEFAULT_CODE) {
  const trimmed = value.trim();
  const match = COUNTRY_CODES.find((item) => trimmed.startsWith(item.code));
  const rest = match ? trimmed.slice(match.code.length) : trimmed;
  return { code: match?.code ?? fallbackCode, number: rest.replace(/\D/g, "").replace(/^0+/, "") };
}
