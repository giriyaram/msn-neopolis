import { contact, project } from "./project";

/**
 * Privacy policy for the MSN Neopolis website.
 *
 * Structure follows the Realvision policy used on raghavakondapur.com,
 * adapted to what this site actually collects (see src/lib/lead.ts,
 * src/app/api/enquiry/route.ts, src/lib/attribution.ts). If the site starts
 * collecting anything new, update this file in the same change.
 */

export const operator = {
  name: "Realvision Reality Consultancy",
  location: "Hyderabad, Telangana",
  role: "authorised channel partner",
  developer: "MSN Realty",
  email: "office@realvision.team",
  reraAgentNo: "A01100003800",
} as const;

export const privacyEffectiveDate = "25 November 2026";

type Block = string | { list: string[] };

export type PolicySection = { id: string; title: string; body: Block[] };

const site = `${project.name}, ${project.locality}`;

export const privacyIntro = [
  `This website is operated by ${operator.name}, ${operator.location} ("Realvision", "we", "us"), an ${operator.role} for ${site}, a residential project developed by ${operator.developer}.`,
  "This policy explains what information we collect when you use this website, call us or message us on WhatsApp, how we use and share it, and the choices you have. By submitting an enquiry or contacting us, you agree to this policy.",
];

export const privacySections: PolicySection[] = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: [
      "Information you give us when you submit an enquiry:",
      { list: ["Your name", "Your mobile number, including country code"] },
      `Residence preferences you choose on the website, if any: configuration (3 or 4 BHK), apartment size, tower, and what you asked for (floor plans, pricing, the pre-launch offer or a general enquiry).`,
      "Information collected automatically when you visit:",
      {
        list: [
          "The page you submitted from, the website that referred you, and your browser type",
          "Campaign details from the link you arrived through, such as UTM parameters and Google Ads click identifiers (GCLID, GBRAID, WBRAID)",
          "Your IP address, used briefly to prevent spam and abuse. It is not stored with your enquiry",
        ],
      },
      "If you call or WhatsApp us, we receive your phone number and any messages you send.",
      "We do not ask for your email address, income, bank or payment details, government ID numbers, or any sensitive personal data through this website.",
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    body: [
      "We use your information to:",
      {
        list: [
          "Respond to your enquiry and call you back",
          "Share official floor plans, the cost sheet, tower-wise availability and pre-launch offer details",
          "Arrange site visits",
          `Send you updates about ${project.name}`,
          "Keep a record of your enquiry and follow-ups in our CRM",
          "Understand which advertising campaigns bring enquiries, including Google Ads conversion measurement",
          "Protect the website against spam, fraud and misuse, and meet our legal obligations",
        ],
      },
      "We do not use your information for purposes unrelated to your enquiry without your consent.",
    ],
  },
  {
    id: "how-we-share",
    title: "How We Share Your Information",
    body: [
      "We do not sell or rent your personal information. We share it only with:",
      {
        list: [
          "Our sales team at Realvision, to handle your enquiry",
          `${operator.developer}, the project developer, for allotments, cost sheets, site visits and bookings`,
          "Service providers who process information on our behalf, such as our CRM platform, website hosting, and analytics and advertising services (Google Analytics, Google Tag Manager and Google Ads)",
          "Government or regulatory authorities, where required by law",
        ],
      },
      "Our service providers may only use your information to provide their services to us.",
    ],
  },
  {
    id: "whatsapp-calls-sms",
    title: "Calls, WhatsApp & SMS",
    body: [
      `By submitting your mobile number, you consent to being contacted by phone call, WhatsApp and SMS about your enquiry and about ${project.name}.`,
      "If you start a WhatsApp chat with us, WhatsApp's own privacy policy also applies to that conversation.",
      "You can ask us to stop contacting you at any time. Just tell us on the call or in a WhatsApp message, or use the contact details below.",
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    body: [
      "We keep your enquiry details for as long as they are needed to respond to you and to follow up during the project's sales period.",
      "When you ask us to delete your information, or once it is no longer needed, we remove it from our active systems within 30 days, except where the law requires us to keep it longer.",
    ],
  },
  {
    id: "data-security",
    title: "Data Security",
    body: [
      "We take reasonable precautions to protect your information. The website uses an encrypted (HTTPS) connection, and access to enquiries is limited to the people who need it. Our CRM platform also applies its own security measures.",
      "No method of transmission over the internet or of electronic storage is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies & Browser Storage",
    body: [
      "This website stores a small amount of information in your browser:",
      {
        list: [
          "The campaign details you arrived with, kept for up to 90 days so that your enquiry is credited to the right campaign",
          "A note that you have already submitted an enquiry, so that we do not keep asking you for your details",
        ],
      },
      "Where enabled, Google Analytics, Google Tag Manager and Google Ads may set cookies to help us understand how visitors use the website and to measure the performance of our ads.",
      "You can clear or block cookies and site data in your browser settings. The website will still work, but your enquiry may not be credited to the campaign you came from.",
    ],
  },
  {
    id: "your-rights",
    title: "Your Rights",
    body: [
      "Under applicable Indian law, including the Digital Personal Data Protection Act, 2023, you can:",
      {
        list: [
          "Ask what personal information we hold about you",
          "Ask us to correct or update it",
          "Ask us to delete it",
          "Withdraw your consent to being contacted",
          "Raise a grievance about how your information is handled",
        ],
      },
      "To make a request, contact us using the details below. We will respond within 7 working days.",
    ],
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    body: [
      "This website links to other services, such as Google Maps for directions and WhatsApp for chat. We are not responsible for the privacy practices or content of those services. Please read their privacy policies.",
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    body: [
      "This website is not intended for anyone under 18, and we do not knowingly collect information from children. If you believe a child has submitted their details, contact us and we will delete them.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    body: [
      "This policy is governed by the laws of India, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023. Any disputes are subject to the jurisdiction of the courts in Hyderabad, Telangana.",
    ],
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    body: [
      "We may update this policy from time to time. Any changes will be posted on this page with a new effective date.",
    ],
  },
];

export const privacyContact = {
  title: "Contact Us",
  intro: "For questions, requests or grievances about your personal information, contact:",
  lines: [
    { label: "Company", value: `${operator.name}, ${operator.location}` },
    { label: "Phone & WhatsApp", value: contact.phoneDisplay, href: contact.telHref },
    { label: "Email", value: operator.email, href: `mailto:${operator.email}` },
    { label: "RERA Agent No.", value: operator.reraAgentNo },
  ],
};
