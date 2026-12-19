export const products = [
  "gold-loan",
  "home-loan",
  "vehicle-loan",
  "personal-loan",
  "agricultural-loan",
  "crop-loan",
  "group-loan",
  "salary-loan",
  "fd-loan",
  "cash-credit",
  "daily-loan",
  "daily-deposit",
  "fixed-deposit",
  "group-account",
  "sms",
  "aadhaar",
  "net-banking",
  "mobile-banking",
  "electricity",
  "cheque",
];
export const pages = [
  "",
  "about",
  "deposits",
  "loans",
  "digital",
  "rates",
  "calculators",
  "contact",
  "transfer",
  "fort",
  "faq",
  "emi",
  "maturity",
  "vision",
  "mission",
  "women",
  "enquiry",
  "location",
];
export const routes = [...pages.slice(1), ...products];
export function group(i: number) {
  return i < 11 ? 3 : i < 14 ? 2 : 4;
}
export const phone = "+919284699392",
  email = "Matosriurbanvihamandwa@gmail.com";
