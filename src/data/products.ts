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
    category: "Retail & Inventory Management",
    headline: "Entelix POS — Control Sales, Stock & Every Branch.",
    shortDescription:
      "Entelix POS brings sales, inventory, payments and branch operations together in one retail management system. Serve customers faster, track stock accurately, manage your team and understand your business performance from one place.",
    cardDescription:
      "Manage sales, inventory, payments and multiple branches from one retail POS system.",
    cardFeatures: [
      "Fast barcode checkout & instant search",
      "Multi-branch sales & stock visibility",
      "Automatic stock updates on every sale",
      "Low-stock alerts for fast-moving items",
      "Daily sales & shift cash reporting",
      "Role-based access for managers & cashiers",
    ],
    overview:
      "Running a retail business means keeping sales, stock, staff and finances in order. When these operations are handled separately, mistakes become harder to trace and business performance becomes difficult to measure. Entelix POS brings these activities into one system, giving retailers a clear view of what is being sold, what is in stock, how each branch is performing and how money moves through the business. Whether you operate a single shop or multiple branches, you can manage daily retail operations with greater accuracy and control.",
    features: [
      "Fast point-of-sale checkout with product search by name, SKU or barcode, flexible tile and list views, and the ability to hold and resume sales.",
      "Offline checkout that allows sales to continue when internet connectivity is interrupted, with automatic synchronization when the connection is restored.",
      "Cash and M-Pesa payments, including M-Pesa STK Push for convenient customer payments.",
      "Flexible unit selling for products sold by piece, pack, tray, carton or other configured units, with automatic pricing and accurate stock deductions.",
      "Clear, print-ready receipts showing sales totals, net amounts and the applicable 16% Kenyan VAT breakdown.",
      "Product catalogue management with categories, brands, product variants, SKU codes, EAN-13 and Code-128 barcode support.",
      "Retail and wholesale pricing options, packaging conversions and a record of product price changes.",
      "Real-time stock tracking for individual branches, including low-stock alerts, supplier receiving and reason-based stock adjustments.",
      "Physical stocktakes with controlled stock-counting processes and records of stock differences.",
      "Inter-branch stock transfers with verification during dispatch and receipt, helping businesses maintain accurate stock records across locations.",
      "Cashier shift management with opening floats, shift closing, expected cash calculations and identification of cash variances.",
      "Full and partial sales returns linked to original receipts, with return validation and automatic restoration of returned stock.",
      "Customer management with quick registration at checkout, a shared customer directory across branches, purchase history and spending statistics.",
      "Staff management with invitation-based access for Owners, Managers and Cashiers, supported by 33 granular permissions.",
      "Business data separation and access controls that protect each business's information from unauthorized access.",
    ],
    challenges: [
      {
        title: "Uncontrolled Stock Across Branches",
        description:
          "Managing inventory through separate records makes it difficult to know what each branch actually has. Unverified transfers, missing stock and inconsistent stock counts can lead to losses and poor purchasing decisions.",
      },
      {
        title: "Sales and Cash Reconciliation Problems",
        description:
          "Manual sales records and cashier handovers make it harder to identify cash differences, verify transactions and understand how much each shift has collected.",
      },
      {
        title: "Slow and Inconsistent Checkout",
        description:
          "Searching for products, calculating different selling units and handling returns manually can slow down service and introduce avoidable pricing and stock errors.",
      },
    ],
    architecturePillars: [
      {
        title: "01. Faster Sales and Checkout",
        description:
          "Process customer purchases using product names, SKUs or barcodes. Hold and resume sales, accept cash and M-Pesa payments, and keep checkout moving even when internet connectivity is unavailable.",
      },
      {
        title: "02. Product Catalogue and Pricing",
        description:
          "Organize products by category, brand and variant. Manage barcodes, packaging units, retail and wholesale prices, and product price changes from one catalogue.",
      },
      {
        title: "03. Inventory and Branch Management",
        description:
          "See stock levels across branches, receive supplier deliveries, record adjustments, perform stocktakes and manage verified transfers between locations.",
      },
      {
        title: "04. Staff, Customers and Financial Control",
        description:
          "Manage cashier shifts, reconcile cash, process sales returns, maintain customer purchase records and control staff access according to assigned responsibilities.",
      },
    ],
    specificationsTitle: "Everything You Need to Run Retail Operations",
    specificationsSubtitle:
      "A connected retail POS and inventory management system for sales, stock, payments, customers and multiple business locations.",
    specifications: [
      {
        name: "Point of Sale and Payments",
        badge: "Cash & M-Pesa",
        detail:
          "Barcode and SKU checkout, cash payments, M-Pesa STK Push, offline transactions, automatic synchronization, held sales and VAT-inclusive receipts.",
      },
      {
        name: "Products and Pricing",
        badge: "Flexible Catalogue",
        detail:
          "Product categories, brands, variants, SKU codes, EAN-13 and Code-128 barcodes, packaging conversions, and retail and wholesale pricing.",
      },
      {
        name: "Inventory and Stock Control",
        badge: "Multi-Branch",
        detail:
          "Branch-level stock tracking, low-stock alerts, supplier receiving, stock adjustments, physical stocktakes and verified inter-branch transfers.",
      },
      {
        name: "Cashier and Shift Management",
        badge: "Cash Reconciliation",
        detail:
          "Cashier shift opening and closing, opening floats, expected cash calculations, shift reconciliation and variance identification.",
      },
      {
        name: "Customers and Sales Returns",
        badge: "Customer Records",
        detail:
          "Customer registration, purchase history, spending statistics, receipt-based full and partial returns, and automatic stock restoration.",
      },
      {
        name: "Team Access and Business Security",
        badge: "33 Permissions",
        detail:
          "Invitation-based team management, Owner, Manager and Cashier roles, granular permissions and database-level business data isolation.",
      },
    ],
    ctaTitle: "Bring Your Retail Operations Under Control.",
    ctaDescription:
      "See how Entelix POS can help your business manage sales, inventory, staff and multiple branches more effectively. Get in touch with our team to discuss your retail operations.",
    demoCtaLabel: "Request a POS Demo",
    faqs: [
      {
        question: "What is Entelix POS?",
        answer:
          "Entelix POS is a retail point-of-sale and inventory management system that helps businesses manage sales, stock, payments, customers, staff and multiple branches from one platform.",
      },
      {
        question: "Can Entelix POS manage multiple shop branches?",
        answer:
          "Yes. Entelix POS supports multi-branch retail management. Businesses can monitor stock at each location, transfer products between branches, manage branch operations and maintain a shared view of business activities.",
      },
      {
        question: "Does Entelix POS support M-Pesa payments?",
        answer:
          "Yes. Entelix POS supports M-Pesa STK Push, allowing customers to make payments through their mobile phones. Cash payments are also supported.",
      },
      {
        question: "Can I continue selling without an internet connection?",
        answer:
          "Yes. Entelix POS supports offline checkout, allowing sales to continue during internet interruptions. Transactions synchronize with the system when connectivity is restored.",
      },
      {
        question: "Does Entelix POS support barcodes and different selling units?",
        answer:
          "Yes. Products can be identified using SKUs and supported barcodes, including EAN-13 and Code-128. Businesses can also configure selling units such as pieces, packs, trays and cartons, with the corresponding pricing and stock deductions.",
      },
      {
        question: "Can Entelix POS calculate VAT on sales?",
        answer:
          "Yes. Sales receipts include a breakdown of the net amount and the applicable 16% Kenyan VAT, helping businesses present clearer transaction records.",
      },
      {
        question: "Can I track cashier sales and cash differences?",
        answer:
          "Yes. Cashiers work within managed shifts. The system calculates expected cash at closing and helps identify differences between expected and actual cash collections.",
      },
      {
        question: "Can Entelix POS manage product returns?",
        answer:
          "Yes. Businesses can process full or partial returns against original sales receipts. The system validates returned quantities and updates inventory accordingly.",
      },
      {
        question: "Which types of businesses can use Entelix POS?",
        answer:
          "Entelix POS is designed for retail businesses such as supermarkets, electronics shops, hardware stores, fashion retailers, cosmetics shops and pharmacies that need better control over sales and inventory.",
      },
    ],
  },
  {
    slug: "entelwork",
    name: "Entelwork",
    liveUrl: "https://entelwork.entelix.co.ke",
    category: "Employee Leave Management",
    headline: "Entelwork — Manage Employee Leave & Keep Your Team on Track.",
    shortDescription:
      "Entelwork simplifies employee leave management by bringing requests, approvals, leave balances and team availability into one place. Give employees a clear way to request time off while helping managers plan workloads and maintain accurate leave records.",
    cardDescription:
      "Manage employee leave requests, approvals, balances and team availability in one place.",
    cardFeatures: [
      "Employee self-service leave requests",
      "Structured approval workflows",
      "Automatic leave balance tracking",
      "Team availability calendar",
      "WhatsApp and email notifications",
      "Leave reports and audit records",
    ],
    overview:
      "Managing employee leave through spreadsheets, emails and informal messages creates unnecessary work for HR teams and managers. Requests become difficult to track, leave balances can become inaccurate and overlapping absences can disrupt daily operations. Entelwork provides a centralized employee leave management system where staff can submit requests, managers can review and approve them, and HR teams can monitor balances and team availability. It gives your organization a more consistent way to manage time off, apply leave policies and maintain reliable employee leave records.",
    features: [
      "Employee self-service portal where staff can submit leave requests, select leave types, choose dates and check their available leave balances.",
      "Operational handover arrangements that allow employees to identify colleagues responsible for their duties while they are away.",
      "Configurable approval workflows that support multiple levels of management review and authorization.",
      "Department-level conflict alerts that help managers identify overlapping leave requests before approving absences.",
      "Automatic leave balance updates when requests are approved, reducing manual calculations and spreadsheet errors.",
      "Configurable annual leave accrual rules, including monthly accrual calculations and carry-forward limits.",
      "Sick leave management with configurable paid and half-pay allowances and optional medical document attachments.",
      "Dedicated maternity and paternity leave categories with separate entitlement tracking.",
      "Custom leave categories for compassionate, bereavement, study, unpaid and other organization-specific leave arrangements.",
      "Centralized team availability calendar showing approved absences across departments.",
      "Department availability views that help managers plan staffing and maintain operational coverage.",
      "Shared team holiday calendar for improved visibility of upcoming absences.",
      "Automated WhatsApp and email notifications for leave requests, approvals, declines and other relevant updates.",
      "Timestamped leave records and audit exports that help HR teams maintain organized records for reporting and payroll processes.",
      "Configurable leave policies and approval structures to support different organizational requirements.",
    ],
    challenges: [
      {
        title: "Overlapping Employee Absences",
        description:
          "When managers cannot see who is already scheduled to be away, multiple employees may request the same dates. This can leave departments understaffed and disrupt important operations.",
      },
      {
        title: "Inaccurate Leave Balances",
        description:
          "Manually calculating accrued leave, carry-forward days and deductions creates room for errors. Inconsistent records can lead to disputes between employees and HR teams.",
      },
      {
        title: "Scattered Leave Requests and Approvals",
        description:
          "When requests are handled through emails, calls and chat messages, it becomes difficult to follow approval progress or retrieve accurate historical records.",
      },
    ],
    architecturePillars: [
      {
        title: "01. Employee Leave Requests",
        description:
          "Give employees a self-service way to request time off, check their leave balances, select leave categories and arrange operational handovers without relying on paperwork or informal messages.",
      },
      {
        title: "02. Structured Approval Workflows",
        description:
          "Route requests through the appropriate managers and approval levels. Provide visibility into overlapping absences so managers can make informed staffing decisions.",
      },
      {
        title: "03. Leave Balances and Policy Management",
        description:
          "Track employee leave entitlements, automate accrual calculations and apply configurable rules for annual, sick, maternity, paternity and custom leave categories.",
      },
      {
        title: "04. Team Availability and HR Records",
        description:
          "View upcoming department absences, coordinate team availability, receive notifications and export organized leave records for HR administration and reporting.",
      },
    ],
    specificationsTitle: "Leave Types and Policy Management",
    specificationsSubtitle:
      "Manage different employee leave entitlements using configurable rules that support your organization's policies and applicable Kenyan leave requirements.",
    specifications: [
      {
        name: "Annual Leave",
        badge: "Automatic Accrual",
        detail:
          "Track monthly leave accruals, available balances, leave deductions and configurable carry-forward limits.",
      },
      {
        name: "Sick Leave",
        badge: "Medical Records",
        detail:
          "Manage sick leave entitlements, configurable paid and half-pay allowances, and optional supporting medical documents.",
      },
      {
        name: "Maternity and Paternity Leave",
        badge: "Separate Entitlements",
        detail:
          "Manage maternity and paternity leave categories with separate entitlement records and approval processes.",
      },
      {
        name: "Compassionate and Custom Leave",
        badge: "Flexible Policies",
        detail:
          "Configure leave categories for bereavement, study, unpaid leave and other organization-specific arrangements.",
      },
      {
        name: "Approval and Availability Management",
        badge: "Team Coordination",
        detail:
          "Configure approval levels, identify overlapping absences, monitor department availability and coordinate employee handovers.",
      },
      {
        name: "Notifications and Reporting",
        badge: "HR Records",
        detail:
          "Send WhatsApp and email updates and export timestamped leave records, balances and supporting documentation.",
      },
    ],
    ctaTitle: "Make Employee Leave Management Easier.",
    ctaDescription:
      "Reduce administrative work, improve leave tracking and give managers better visibility of team availability. Talk to our team about bringing your organization's leave processes into Entelwork.",
    demoCtaLabel: "Request an Entelwork Demo",
    faqs: [
      {
        question: "What is Entelwork?",
        answer:
          "Entelwork is an employee leave management system that helps organizations manage leave requests, approval workflows, employee balances, team availability and HR leave records from one platform.",
      },
      {
        question: "How do employees apply for leave?",
        answer:
          "Employees use the self-service portal to select a leave category, choose their requested dates, review their available balance, arrange an operational handover and submit the request for approval.",
      },
      {
        question: "Can Entelwork support multiple levels of leave approval?",
        answer:
          "Yes. Organizations can configure approval workflows involving different management levels. Managers can review requests and check overlapping departmental absences before making approval decisions.",
      },
      {
        question: "Does Entelwork automatically calculate employee leave balances?",
        answer:
          "Yes. Entelwork tracks leave balances and supports configurable accrual rules, including monthly annual leave accruals and carry-forward limits. Approved leave requests update the relevant balances.",
      },
      {
        question: "Which types of employee leave does Entelwork support?",
        answer:
          "Entelwork supports annual leave, sick leave, maternity leave, paternity leave, compassionate leave, bereavement leave, study leave, unpaid leave and other configurable company leave categories.",
      },
      {
        question: "Can we configure our organization's leave policies?",
        answer:
          "Yes. Organizations can configure leave categories, accrual rules, carry-forward limits and approval workflows to reflect their internal policies and applicable employment requirements.",
      },
      {
        question: "Can managers see which employees are on leave?",
        answer:
          "Yes. Department availability views and the shared team calendar help managers see approved absences and upcoming leave, making it easier to plan workloads and maintain team coverage.",
      },
      {
        question: "Does Entelwork send leave request notifications?",
        answer:
          "Yes. Entelwork supports WhatsApp and email notifications to keep employees, managers and relevant HR personnel informed about leave requests and approval updates.",
      },
      {
        question: "Can HR export employee leave records?",
        answer:
          "Yes. HR teams can export organized, timestamped leave records and relevant supporting information for internal reporting, payroll administration and record-keeping.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductData | undefined {
  return products.find((p) => p.slug === slug);
}
