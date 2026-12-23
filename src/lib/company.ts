/**
 * Registered company details. Used by the seed and as the fallback for any Business Details field
 * left empty in the admin panel, so the legal name, CIN, address, email and phone always appear on
 * the site (payment gateways require them on Contact, About, Terms and the footer).
 */
export const COMPANY = {
  tradeName: "KissanDukkan",
  legalName: "AGRIZENITH TECH PRIVATE LIMITED",
  cin: "U62090DL2025PTC460639",
  rocName: "ROC Delhi I",
  registrationNo: "460639",
  incorporationDate: "29/12/2025",
  registeredAddress: "A-62-D, S-2 Floor, S Kalkaji, Kalkaji, South Delhi, New Delhi, Delhi, India, 110019",
  supportEmail: "agrizenith5@gmail.com",
  supportPhone: "+91 92117 66574",
} as const;

/** Old schema default that was never a real mailbox. */
export const PLACEHOLDER_SUPPORT_EMAIL = "support@kissandukkan.in";
