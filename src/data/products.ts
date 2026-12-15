export interface ProductData {
  slug: "entelix-pos" | "entelwork";
  name: string;
  status?: string;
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
    status: "In Development",
    liveUrl: "https://entelpos.entelix.co.ke",
    category: "Retail & Commerce Platform",
    headline: "Multi-branch Point of Sale and inventory control built for retail shops.",
    shortDescription:
      "Entelix POS is a multi-tenant, multi-branch retail Point of Sale and inventory management platform connecting counter checkout, cashier shift balancing, stock movements, branch transfers, customer records, and returns.",
    cardDescription:
      "Multi-branch Point of Sale and inventory control built for retail shops.",
    cardFeatures: [
      "Fast counter checkout & VAT receipts",
      "Multi-unit selling & barcode support",
      "Per-branch stock & branch transfers",
      "Cashier shifts & drawer reconciliation",
      "Role-based access & tenant isolation",
    ],
    overview:
      "Entelix POS is a multi-tenant, multi-branch retail Point of Sale and inventory management platform. It connects counter checkout, cashier shift balancing, stock movements, branch transfers, customer records, and returns in one system—with database-level tenant isolation and role-based access control for Owners, Managers, and Cashiers.",
    features: [
      "Fast counter selling with SKU/barcode search, tile or list views, and local cart hold & resume",
      "Multi-unit selling (Piece, Pack, Tray, Carton) with automatic unit pricing & base-stock deduction",
      "VAT-inclusive receipt breakdown (net subtotal & Kenya 16% VAT) with print-ready formatting",
      "Per-branch stock tracking, append-only stock ledger, stocktakes, and verified inter-branch transfers",
      "Cashier shift open/close with server-calculated expected cash, variance flagging & single active shift enforcement",
      "Receipt-based full or partial returns with over-return protection & automatic inventory restoration",
      "Cross-branch customer directory with checkout Quick Add and net spending analytics",
      "Invite-only team access with Owner, Manager & Cashier roles (33 granular permissions) and PostgreSQL RLS isolation",
    ],
    challenges: [
      {
        title: "Multi-Branch Stock Discrepancies",
        description:
          "Tracking stock separately across branches without a unified ledger leads to unverified transfers, unexplained shrinkage, and messy physical stocktakes.",
      },
      {
        title: "Cash Drawer & Shift Variances",
        description:
          "Manual shift handovers and overlapping cashier sessions make it hard to reconcile opening floats, cash sales, and closing drawer totals accurately.",
      },
      {
        title: "Complex Units, Pricing & Returns",
        description:
          "Retailers selling by Piece, Pack, Tray, or Carton often struggle with manual price overrides, barcode mismatches, and duplicate or unverified item returns.",
      },
    ],
    architecturePillars: [
      {
        title: "01. Point of Sale & Counter Checkout",
        description:
          "Search by name, SKU, or barcode, switch between tile and list views, hold/resume carts locally per shift, and process idempotent cash checkouts with Kenya 16% VAT-inclusive receipts.",
      },
      {
        title: "02. Catalogue, Barcodes & Tiered Pricing",
        description:
          "Organize categories, brands, and variants with unit-of-measure conversions, EAN-13 and Code-128 barcode support, retail/wholesale price tiers, and full price-change logs.",
      },
      {
        title: "03. Inventory, Stocktakes & Transfers",
        description:
          "Monitor per-branch stock and low-stock thresholds backed by an immutable stock movement ledger, supplier receiving, frozen physical stocktakes, and verified branch transfers.",
      },
      {
        title: "04. Shifts, Returns, Customers & Security",
        description:
          "Enforce single active cashier shifts with server-calculated expected cash, receipt-based returns with stock restoration, a cross-branch customer directory, and forced PostgreSQL RLS.",
      },
    ],
    specificationsTitle: "Core Modules & Platform Controls",
    specificationsSubtitle:
      "Built with multi-tenant PostgreSQL Row-Level Security and 33 granular permissions.",
    specifications: [
      {
        name: "Counter Checkout & VAT",
        badge: "Cash & Hold",
        detail:
          "SKU/barcode search, multi-unit pricing, Kenya 16% VAT breakdown, local cart hold/resume, and idempotent cash checkout.",
      },
      {
        name: "Catalogue & Barcodes",
        badge: "EAN-13 / Code-128",
        detail:
          "Hierarchical categories, variants, packaging conversions (e.g., 1 Tray = 30 Pieces), and retail/wholesale price tiers.",
      },
      {
        name: "Multi-Branch Inventory",
        badge: "Immutable Ledger",
        detail:
          "Per-branch stock levels, supplier receiving, reasoned adjustments, physical stocktakes, and inter-branch transfers.",
      },
      {
        name: "Shifts, Returns & RLS",
        badge: "PostgreSQL RLS",
        detail:
          "Server-calculated shift cash reconciliation, receipt-based returns, cross-branch customers, and Owner/Manager/Cashier RBAC.",
      },
    ],
    ctaTitle: "Interested in Early Access to Entelix POS?",
    ctaDescription:
      "Entelix POS is currently in active development. Schedule a walkthrough with our team to explore built modules or discuss pilot onboarding for your retail shop.",
    demoCtaLabel: "Request POS Walkthrough",
    faqs: [
      {
        question: "What is the current development status of Entelix POS?",
        answer:
          "Entelix POS is currently in active development. Core counter cash checkout, VAT-inclusive receipts, multi-unit selling, product variants and barcodes, multi-branch inventory, stocktakes, inter-branch transfers, cashier shifts, receipt-based returns, customer directory, and RLS team security are built today, while M-Pesa STK push and full offline checkout sync are planned.",
      },
      {
        question: "How does multi-unit selling and Kenya VAT work?",
        answer:
          "You can sell the same item by base unit or packaging unit (such as Piece, Pack, Tray, or Carton) with automatic unit pricing and base-stock deduction, while receipts automatically break down net subtotal and Kenya 16% VAT.",
      },
      {
        question: "Can we manage stock and transfers across multiple branches?",
        answer:
          "Yes. Stock is tracked per branch with configurable low-stock thresholds, an append-only movement ledger, frozen physical stocktakes, and inter-branch transfers verified on dispatch and receipt.",
      },
      {
        question: "How does Entelix POS secure business data and staff access?",
        answer:
          "Every business is isolated at the database level using forced PostgreSQL Row-Level Security (RLS) with invite-only access for Owners, Managers, and Cashiers backed by 33 granular permissions and an append-only audit log.",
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
