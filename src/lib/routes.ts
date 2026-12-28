import { published } from "./publications";
export const loans = [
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
];
export const deposits = ["daily-deposit", "fixed-deposit", "group-account"];
export const services = [
  "sms",
  "aadhaar",
  "net-banking",
  "mobile-banking",
  "electricity",
  "cheque",
];
export const products = [...loans, ...deposits, ...services];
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
  "privacy",
  "grievance",
  "careers",
  ...published,
];
export const routes = [...pages.slice(1), ...products];
export function group(i: number) {
  return loans.includes(products[i])
    ? 3
    : deposits.includes(products[i])
      ? 2
      : 4;
}
export const phone = "+919284699392",
  whatsapp = "https://wa.me/" + phone.slice(1);
