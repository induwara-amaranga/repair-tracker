// Countries, currencies and time zones. Safe to import from server and client code, but build the
// option lists on the server: names differ between Node and browsers, which would break hydration.

/** Currency in use in each country (Unicode CLDR 49 currency data). */
const CURRENCY_COUNTRIES = `AED AE|AFN AF|ALL AL|AMD AM|AOA AO|ARS AR|AUD AU CC CX KI NF NR TV|AWG AW|AZN AZ|BAM BA|BBD BB|BDT BD
|BHD BH|BIF BI|BMD BM|BND BN|BOB BO|BRL BR|BSD BS|BTN BT|BWP BW|BYN BY|BZD BZ|CAD CA|CDF CD|CHF CH LI|CLP CL|CNY CN|COP CO|CRC CR
|CUP CU|CVE CV|CZK CZ|DJF DJ|DKK DK FO GL|DOP DO|DZD DZ|EGP EG|ERN ER|ETB ET
|EUR AD AT AX BE BG BL CY DE EE ES FI FR GF GP GR HR IE IT LT LU LV MC ME MF MQ MT NL PM PT RE SI SK SM VA XK YT
|FJD FJ|FKP FK|GBP GB GG GS IM JE|GEL GE|GHS GH|GIP GI|GMD GM|GNF GN|GTQ GT|GYD GY|HKD HK|HNL HN|HTG HT|HUF HU|IDR ID|ILS IL PS|INR IN
|IQD IQ|IRR IR|ISK IS|JMD JM|JOD JO|JPY JP|KES KE|KGS KG|KHR KH|KMF KM|KPW KP|KRW KR|KWD KW|KYD KY|KZT KZ|LAK LA|LBP LB|LKR LK
|LRD LR|LSL LS|LYD LY|MAD EH MA|MDL MD|MGA MG|MKD MK|MMK MM|MNT MN|MOP MO|MRU MR|MUR MU|MVR MV|MWK MW|MXN MX|MYR MY|MZN MZ|NAD NA
|NGN NG|NIO NI|NOK NO SJ|NPR NP|NZD CK NU NZ PN TK|OMR OM|PEN PE|PGK PG|PHP PH|PKR PK|PLN PL|PYG PY|QAR QA|RON RO|RSD RS|RUB RU
|RWF RW|SAR SA|SBD SB|SCR SC|SDG SD|SEK SE|SGD SG|SHP SH|SLE SL|SOS SO|SRD SR|SSP SS|STN ST|SYP SY|SZL SZ|THB TH|TJS TJ|TMT TM
|TND TN|TOP TO|TRY TR|TTD TT|TWD TW|TZS TZ|UAH UA|UGX UG|USD AS BQ EC FM GU IO MH MP PA PR PW SV TC TL US VG VI|UYU UY|UZS UZ|VES VE
|VND VN|VUV VU|WST WS|XAF CF CG CM GA GQ TD|XCD AG AI DM GD KN LC MS VC|XCG CW SX|XOF BF BJ CI GW ML NE SN TG|XPF NC PF WF|YER YE
|ZAR ZA|ZMW ZM|ZWG ZW`;

const COUNTRY_CURRENCY: Record<string, string> = {};
const CURRENCIES: string[] = [];
for (const row of CURRENCY_COUNTRIES.split("|")) {
  const [currency, ...countries] = row.trim().split(" ");
  CURRENCIES.push(currency);
  for (const c of countries) COUNTRY_CURRENCY[c] = currency;
}

export const DEFAULT_CURRENCY = "USD";
export const DEFAULT_TIME_ZONE = "UTC";

export const isCountry = (c: string | null | undefined): c is string => !!c && Object.hasOwn(COUNTRY_CURRENCY, c);
export const isCurrency = (c: string | null | undefined): c is string => !!c && CURRENCIES.includes(c);
export function isTimeZone(tz: string | null | undefined): tz is string {
  // Names only: engines also accept offsets such as "+05:30", which the database refuses
  if (!tz || !/^[A-Za-z_]+(\/[A-Za-z0-9_+-]+)*$/.test(tz)) return false;
  try { new Intl.DateTimeFormat("en", { timeZone: tz }); return true; } catch { return false; }
}
export const currencyFor = (country: string | null | undefined) => (isCountry(country) ? COUNTRY_CURRENCY[country] : DEFAULT_CURRENCY);

export type Option = { value: string; label: string };
const byLabel = (a: Option, b: Option) => a.label.localeCompare(b.label, "en");

export function countryName(code: string | null | undefined) {
  return isCountry(code) ? new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code : "";
}
export const countryOptions = (): Option[] =>
  Object.keys(COUNTRY_CURRENCY).map((c) => ({ value: c, label: countryName(c) })).sort(byLabel);

export function currencyOptions(): Option[] {
  const names = new Intl.DisplayNames(["en"], { type: "currency" });
  return CURRENCIES.map((c) => ({ value: c, label: `${c} · ${names.of(c)}` })).sort(byLabel);
}

// Engines still list some zones under their old names
const RENAMED: Record<string, string> = {
  "Asia/Calcutta": "Asia/Kolkata", "Asia/Katmandu": "Asia/Kathmandu", "Asia/Rangoon": "Asia/Yangon", "Asia/Saigon": "Asia/Ho_Chi_Minh",
  "Europe/Kiev": "Europe/Kyiv", "America/Buenos_Aires": "America/Argentina/Buenos_Aires", "Atlantic/Faeroe": "Atlantic/Faroe",
  "Pacific/Truk": "Pacific/Chuuk", "Pacific/Ponape": "Pacific/Pohnpei", "America/Godthab": "America/Nuuk", "Africa/Asmera": "Africa/Asmara",
};
/** Every time zone, plus the one in use if this server lists it under another name. */
export function timeZoneOptions(current?: string): Option[] {
  const zones = new Set(["UTC", ...Intl.supportedValuesOf("timeZone").map((z) => RENAMED[z] ?? z)]);
  if (isTimeZone(current)) zones.add(current);
  return [...zones].map((z) => ({ value: z, label: z.replace(/_/g, " ") })).sort(byLabel);
}
