/**
 * Tools strip (Tools.astro): logos only, in brand colours, served as
 * files from public/images/tools/ (trimmed to their visible edges).
 * Sources: Simple Icons (CC0, simpleicons.org) for most; Microsoft
 * Excel and Power BI from Wikimedia Commons (PD-textlogo); Tally
 * cropped from Wikimedia Commons "Tally - Logo.png". All names and
 * logos are trademarks of their owners, shown only to say we work
 * with these tools. ratio = width / height of the trimmed logo.
 */
export interface Tool {
  name: string;
  src: string;
  ratio: number;
}

export const tools: Tool[] = [
  { name: "Tally", src: "/images/tools/tally.webp", ratio: 1.958 },
  { name: "Zoho", src: "/images/tools/zoho.svg", ratio: 2.339 },
  { name: "SAP", src: "/images/tools/sap.svg", ratio: 2.02 },
  { name: "Microsoft Excel", src: "/images/tools/excel.svg", ratio: 0.972 },
  { name: "Shopify", src: "/images/tools/shopify.svg", ratio: 0.88 },
  { name: "n8n", src: "/images/tools/n8n.svg", ratio: 2.5 },
  { name: "UiPath", src: "/images/tools/uipath.svg", ratio: 2.899 },
  { name: "Power BI", src: "/images/tools/power-bi.svg", ratio: 0.755 },
  { name: "Google Sheets", src: "/images/tools/google-sheets.svg", ratio: 0.728 },
  { name: "WhatsApp", src: "/images/tools/whatsapp.svg", ratio: 0.996 },
  { name: "Razorpay", src: "/images/tools/razorpay.svg", ratio: 0.87 },
  { name: "HubSpot", src: "/images/tools/hubspot.svg", ratio: 0.955 },
  { name: "Odoo", src: "/images/tools/odoo.svg", ratio: 3.15 },
  { name: "Zapier", src: "/images/tools/zapier.svg", ratio: 1 },
  { name: "Make", src: "/images/tools/make.svg", ratio: 1.408 },
  { name: "Airtable", src: "/images/tools/airtable.svg", ratio: 1.194 },
  { name: "WooCommerce", src: "/images/tools/woocommerce.svg", ratio: 4.938 },
  { name: "PostgreSQL", src: "/images/tools/postgresql.svg", ratio: 0.967 },
  { name: "Python", src: "/images/tools/python.svg", ratio: 0.99 },
  { name: "Google Cloud", src: "/images/tools/google-cloud.svg", ratio: 1.246 },
  { name: "Snowflake", src: "/images/tools/snowflake.svg", ratio: 1.047 },
  { name: "Docker", src: "/images/tools/docker.svg", ratio: 1.709 },
];
