export interface ProductData {
  slug: "entelix-pos" | "entelwork";
  name: string;
  liveUrl: string;
  category: string;
  headline: string;
  shortDescription: string;
  cardDescription: string;
  cardFeatures: string[];
  overview: string;
  features: string[];
  challenges: {
    title: string;
    description: string;
  }[];
  architecturePillars: {
    title: string;
    description: string;
  }[];
  specificationsTitle: string;
  specificationsSubtitle: string;
  specifications: {
    name: string;
    badge?: string;
    detail: string;
  }[];
  ctaTitle: string;
  ctaDescription: string;
  demoCtaLabel: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const products: ProductData[] = [
  {
    slug: "entelix-pos",
    name: "Entelix POS",
    liveUrl: "https://entelpos.entelix.co.ke",
    category: "Retail & Commerce Platform",
    headline: "Entelix POS: Offline-First Retail & Multi-Branch Point of Sale",
    shortDescription:
      "High-speed retail point of sale engineered for supermarkets, merchants, and multi-branch chains. Features split-second barcode processing, automated M-Pesa STK push, and uninterrupted offline continuity.",
    cardDescription:
      "Fast, offline-first point of sale and inventory control for modern retail.",
    cardFeatures: [
      "Offline-first sync",
      "Instant M-Pesa STK push",
      "Multi-branch stock tracking",
      "Receipt & barcode hardware",
      "Shift audits & role access",
    ],
    overview:
      "An offline-first point of sale and inventory platform engineered to keep checkout lines moving, reduce stock shrinkage, and give retail teams clear visibility across branch locations.",
    features: [
      "Offline-first local SQLite engine with automated background cloud sync",
      "One-click Daraja M-Pesa STK push with instant payment callback",
      "Centralized multi-store inventory tracking & branch stock transfers",
      "Plug-and-play support for thermal receipt printers & barcode scanners",
      "Cashier shift audits, tamper-resistant X/Z reports & role-based permissions",
    ],
    challenges: [
      {
        title: "Connectivity Interruptions",
        description:
          "Cloud-only systems stall when fiber or cellular networks drop. Cashiers cannot scan items, queues back up, and sales are lost.",
      },
      {
        title: "Multi-Branch Inventory Gaps",
        description:
          "Without centralized stock visibility, head offices struggle to balance stock across outlets—leading to over-ordering in one branch and stockouts in another.",
      },
      {
        title: "Manual Payment Reconciliation",
        description:
          "Manually copying M-Pesa confirmation codes from customer phones introduces human errors, slows down checkout, and creates hours of end-of-day reconciliation.",
      },
    ],
    architecturePillars: [
      {
        title: "Local SQLite Transaction Storage",
        description:
          "Every scan, cart update, and tender is committed locally first, allowing terminals to operate smoothly even when disconnected from the internet.",
      },
      {
        title: "Background Delta Syncing",
        description:
          "Once connectivity is available, terminals securely batch and sync encrypted transaction records to the central database without interrupting cashiers.",
      },
      {
        title: "Direct M-Pesa STK Integration",
        description:
          "Cashiers trigger an STK prompt directly to the customer's phone from the register, automatically recording confirmed payment callbacks on the receipt.",
      },
      {
        title: "Shift Auditing & Role Security",
        description:
          "Closed transactions are locked against edits, cash drawer events are logged, and end-of-day X/Z shift reports reconcile expected vs. counted tender.",
      },
    ],
    specificationsTitle: "Hardware & Peripheral Compatibility",
    specificationsSubtitle: "Built to work with standard retail point-of-sale hardware.",
    specifications: [
      {
        name: "Thermal Receipt Printers",
        detail: "ESC/POS 58mm and 80mm USB, Ethernet, and Bluetooth thermal receipt printers.",
      },
      {
        name: "1D / 2D Barcode Scanners",
        detail: "Plug-and-play USB and wireless laser/CCD barcode and QR scanners.",
      },
      {
        name: "Electronic Cash Drawers",
        detail: "RJ11/RJ12 trigger drawers synchronized with completed receipt prints.",
      },
      {
        name: "Customer Pole Displays",
        detail: "Clear line-item and total pricing feedback visible to the customer at checkout.",
      },
    ],
    ctaTitle: "Ready to Modernize Your Retail Checkout?",
    ctaDescription:
      "Book a guided walkthrough with our engineering team to see how Entelix POS fits your store workflow.",
    demoCtaLabel: "Request POS Demo",
    faqs: [
      {
        question: "Does Entelix POS keep working when the internet goes down?",
        answer:
          "Yes. Entelix POS uses an offline-first local SQLite database so cashiers can scan barcodes, process sales, and print receipts without interruption. All transactions automatically synchronize to the cloud once connectivity returns.",
      },
      {
        question: "How does M-Pesa STK Push integration work?",
        answer:
          "At checkout, the cashier triggers a Daraja M-Pesa STK prompt directly to the customer's phone. Once the customer enters their M-Pesa PIN, the callback confirms payment automatically in the POS without manual Till checks.",
      },
      {
        question: "Can Entelix POS manage multiple store branches?",
        answer:
          "Yes. You can track stock levels per branch, manage inter-branch stock transfers, and monitor consolidated sales and cashier shift audits from a central dashboard.",
      },
      {
        question: "What POS hardware is supported?",
        answer:
          "Entelix POS works with standard USB and Bluetooth thermal receipt printers as well as 1D/2D barcode scanners.",
      },
    ],
  },
  {
    slug: "entelwork",
    name: "Entelwork",
    liveUrl: "https://entelwork.entelix.co.ke",
    category: "Workforce & HR Governance",
    headline: "Entelwork: Modern Leave & Workforce Availability Platform",
    shortDescription:
      "Automated leave management platform engineered to eliminate chaotic HR spreadsheets, uncoordinated team absences, and keep leave records organized and compliant.",
    cardDescription:
      "Automated leave tracking and team availability without spreadsheets.",
    cardFeatures: [
      "Self-service leave requests",
      "Multi-tier approvals",
      "Automated balance accruals",
      "Team absence calendar",
      "WhatsApp & email alerts",
    ],
    overview:
      "A centralized leave and workforce availability platform built to replace manual spreadsheets, reduce overlapping absences, and give HR and managers clear team visibility.",
    features: [
      "Self-service employee leave booking with operational handover tagging",
      "Multi-tier hierarchical manager approval chains with conflict alerts",
      "Configurable leave accrual rules aligned with Kenyan employment standards",
      "Interactive department availability view & team holiday calendar",
      "Automated WhatsApp & Email notifications with clean audit exports",
    ],
    challenges: [
      {
        title: "Uncoordinated Team Absences",
        description:
          "Without a shared calendar, multiple key team members can request leave for the same dates—leaving departments understaffed.",
      },
      {
        title: "Leave Balance Disputes",
        description:
          "Manual spreadsheet tracking often leads to errors in accrued days, carry-overs, or exit settlements, creating avoidable HR friction.",
      },
      {
        title: "Scattered Email & Chat Requests",
        description:
          "Approvals buried in email threads and chat messages force HR teams to spend hours every month piecing together who was off and why.",
      },
    ],
    architecturePillars: [
      {
        title: "01. Self-Service Request & Handover",
        description:
          "Employees check their live leave balance, pick dates, select a leave category, and tag a colleague for operational handover in a single form.",
      },
      {
        title: "02. Manager Conflict Check",
        description:
          "Line managers receive instant alerts and review requests alongside overlapping departmental absences before approving or declining.",
      },
      {
        title: "03. Automated Balance Ledger",
        description:
          "Approved requests automatically update the employee's leave ledger and reflect immediately on the shared team availability calendar.",
      },
      {
        title: "04. Structured Audit Exports",
        description:
          "HR teams can export clean, timestamped leave summaries and supporting attachments for payroll and record-keeping.",
      },
    ],
    specificationsTitle: "Configurable Leave Policy Profiles",
    specificationsSubtitle:
      "Supports statutory and custom company leave policies aligned with Kenyan employment standards.",
    specifications: [
      {
        name: "Annual Leave",
        badge: "Accrual Engine",
        detail: "Automated monthly accrual tracking with configurable carry-forward limits.",
      },
      {
        name: "Sick Leave",
        badge: "Document Upload",
        detail: "Tracks paid and half-pay allowances with optional medical note attachments.",
      },
      {
        name: "Maternity & Paternity Leave",
        badge: "Statutory",
        detail: "Dedicated leave pools tracked separately from annual leave entitlements.",
      },
      {
        name: "Compassionate & Custom Leave",
        badge: "Flexible Rules",
        detail: "Configurable categories for bereavement, study, or unpaid leave with manager sign-off.",
      },
    ],
    ctaTitle: "Ready to Replace Leave Spreadsheets?",
    ctaDescription:
      "Schedule a demonstration to see how Entelwork adapts to your organization's leave policies and approval structure.",
    demoCtaLabel: "Request Entelwork Demo",
    faqs: [
      {
        question: "How do employees apply for leave in Entelwork?",
        answer:
          "Employees log into their self-service portal, select their leave type, check available balances, tag an operational handover colleague, and submit their request in under a minute.",
      },
      {
        question: "Does Entelwork support multi-level manager approvals?",
        answer:
          "Yes. You can configure single-tier or multi-tier approval chains where line managers and HR receive instant notifications and see overlapping department absences before approving.",
      },
      {
        question: "Can we configure Kenyan statutory and custom leave types?",
        answer:
          "Yes. Entelwork supports annual leave accruals with carry-forward rules, sick leave with document uploads, maternity and paternity leave, and custom company leave categories.",
      },
      {
        question: "Can HR export leave records for payroll and audits?",
        answer:
          "Yes. HR teams can export clean, timestamped leave summaries, balance ledgers, and uploaded attachments for payroll processing and compliance audits.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductData | undefined {
  return products.find((p) => p.slug === slug);
}
