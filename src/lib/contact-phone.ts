import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";

export const defaultContactCountry: CountryCode = "CO";

export function parseContactPhone(raw: string, defaultCountry: CountryCode) {
  const input = raw.trim().replace(/^00\s*/, "+");
  const phone = parsePhoneNumberFromString(input, { defaultCountry, extract: false });
  return phone?.isValid() && !phone.ext ? phone : undefined;
}
