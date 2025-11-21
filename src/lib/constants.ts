export const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/csv",
  "image/jpeg",
  "image/png",
];

export const ACCEPTED_FILE_EXTENSIONS = [
  ".pdf",
  ".xls",
  ".xlsx",
  ".csv",
  ".jpg",
  ".jpeg",
  ".png",
];

export const MAX_FILE_SIZE_MB = 25;
export const MAX_UPLOAD_FILES = 10;
export const SESSION_TIMEOUT_MS = 30 * 60 * 1000;

export const marketingHighlights = [
  {
    title: "Frictionless Intake",
    description:
      "Drag-and-drop bulk audit evidence with automatic categorization and validation rules.",
  },
  {
    title: "Medical-Grade Compliance",
    description:
      "SOC 2 and HIPAA friendly controls with full audit trails and retention policies.",
  },
  {
    title: "Realtime Visibility",
    description:
      "Dashboard insights showing reviewer status, outstanding requests and delivery dates.",
  },
];

export const pricingTiers = [
  {
    title: "Foundation",
    price: "$299",
    description: "Up to 50 uploads a month, basic support.",
  },
  {
    title: "Scale",
    price: "$799",
    description: "Unlimited uploads, dedicated CSM and audit prep.",
  },
];
