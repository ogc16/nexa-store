export type AppStatus = 'published' | 'coming-soon';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export type Build = {
  id: string;
  name: string;
  kind: 'Portable' | 'Developer';
  file: string;
  size: string;
  hash: string;
  requires: string;
  note: string;
};

export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type AppRecord = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string[];
  category: string;
  categories: string[];
  platform: string;
  platforms: Array<'Phone' | 'Desktop'>;
  version: string;
  updated: string;
  firstPublished: string;
  price: 'Free';
  publisher: string;
  status: AppStatus;
  featured?: boolean;
  editorsPick?: boolean;
  accent: string;
  accentSoft: string;
  icon: string;
  screenshots?: Screenshot[];
  features: { title: string; body: string }[];
  whatsNew: string[];
  requirements: { label: string; value: string }[];
  builds?: Build[];
  rating: { average: number; count: number } | null;
  ageRating: string;
  languages: string;
  size: string;
  reportUrl?: string;
  links?: { label: string; href: string }[];
};

export const apps: AppRecord[] = [
  {
    slug: 'nexamart-pos',
    name: 'NexaMart POS',
    tagline: 'Point of sale, inventory and receipts for the shop floor.',
    summary:
      'A complete retail counter in one calm Windows app. Ring up sales, take split payments, track stock, print thermal receipts and close the day with reports, all from one offline SQLite database.',
    description: [
      'NexaMart POS replaces the paper sales book with a single desktop workspace. Every sale writes its header, line items, stock movements and payment allocation in one atomic transaction, so a failed checkout never leaves half a sale behind.',
      'The checkout is built for speed. Scan a QR label or type a SKU, tap a favourite tile, adjust quantities with steppers and complete the sale with F2. Split payments across cash, mobile money and card, and see the change due in a large, touch-friendly figure.',
      'Managers get the other half of the picture: low-stock highlighting, reorder levels, supplier receipts, held sales, customer loyalty points, sales history and a report centre that answers the questions a small shop actually asks.',
    ],
    category: 'Business',
    categories: ['Business', 'Productivity', 'Finance'],
    platform: 'Windows',
    platforms: ['Desktop'],
    version: '1.4.0',
    updated: '3 December 2026',
    firstPublished: '3 December 2026',
    price: 'Free',
    publisher: 'NexaMart',
    status: 'published',
    featured: true,
    editorsPick: true,
    accent: '#7A1E2B',
    accentSoft: '#F7EAEC',
    icon: 'nexamart',
    screenshots: [
      {
        src: asset('/screenshots/01_dashboard.png'),
        alt: 'NexaMart POS dashboard with daily sales, low stock and recent transactions',
        caption: 'The dashboard opens on the numbers that matter today.',
      },
      {
        src: asset('/screenshots/03_pos.png'),
        alt: 'NexaMart POS checkout with category tiles, cart and payment summary',
        caption: 'Scan-first checkout with quick tiles, VAT and change due.',
      },
      {
        src: asset('/screenshots/02_products.png'),
        alt: 'Products and inventory browser with categories and stock levels',
        caption: 'Products, categories and reorder levels in one tree.',
      },
      {
        src: asset('/screenshots/05_transactions.png'),
        alt: 'Sales history with date filters and line item detail',
        caption: 'Every sale, filterable and auditable.',
      },
      {
        src: asset('/screenshots/06_reports.png'),
        alt: 'Report centre showing sales by payment method and top sellers',
        caption: 'Reports that answer real shop questions.',
      },
      {
        src: asset('/screenshots/07_restock.png'),
        alt: 'Receive stock form with supplier receipt and movement audit',
        caption: 'Receive supplier stock and keep the movement log.',
      },
      {
        src: asset('/screenshots/08_itemqr.png'),
        alt: 'Printable QR item label generated for a product SKU',
        caption: 'Generate printable QR labels for any product.',
      },
      {
        src: asset('/screenshots/09_receiptqr.png'),
        alt: 'Receipt with a signed verification QR code',
        caption: 'Receipts carry a signed QR you can verify.',
      },
      {
        src: asset('/screenshots/04_customers.png'),
        alt: 'Customer list with contact details and total spend',
        caption: 'Customers, spend history and loyalty points.',
      },
    ],
    features: [
      {
        title: 'Atomic sales',
        body: 'Sales, items, payments, stock movements and loyalty points commit together or roll back together.',
      },
      {
        title: 'Split payments',
        body: 'Combine cash, mobile money and card on one ticket, with balance and change calculated for you.',
      },
      {
        title: 'Stock control',
        body: 'Low-stock highlighting, reorder levels and supplier receipts, with audited admin overrides.',
      },
      {
        title: 'QR everywhere',
        body: 'Scan item labels, print QR labels and issue receipts with a signed verification code.',
      },
      {
        title: 'Thermal receipts',
        body: '58mm receipts with shop identity, tax ID, payment breakdown and change due.',
      },
      {
        title: 'Offline by design',
        body: 'A local SQLite database seeds itself on first run. No account, no cloud, no connection needed.',
      },
    ],
    whatsNew: [
      'Held sales: park a ticket, serve the next customer and resume it later.',
      'Loyalty points now post inside the same atomic sale transaction.',
      'New QR receipt verification fingerprint and PNG export.',
      'Adaptive layouts for smaller laptops and large counter monitors.',
      'Faster product search with scan-first focus on F3.',
    ],
    requirements: [
      { label: 'Operating system', value: 'Windows 10 or Windows 11, 64-bit' },
      { label: 'Runtime', value: 'None for the portable build. .NET 10 Desktop Runtime for the developer build.' },
      { label: 'Memory', value: '4 GB RAM' },
      { label: 'Storage', value: '300 MB free space' },
      { label: 'Display', value: '1280 x 720 or larger' },
      { label: 'Input', value: 'Keyboard and mouse. Optional USB QR scanner.' },
    ],
    builds: [
      {
        id: 'portable',
        name: 'Portable release',
        kind: 'Portable',
        file: asset('/downloads/NexaMartPOS-1.4.0-win-x64-portable.zip'),
        size: '46.6 MB',
        hash: '49726B673003410161EEAFCA03D095127D0CF9BE1FF938B0FFB1651DD30AE561',
        requires: 'Windows 10/11 x64. Nothing else to install.',
        note: 'Self-contained single-file build. Extract and run NexaMartPOS.exe. Creates its own Data folder on first launch.',
      },
      {
        id: 'developer',
        name: 'Developer build',
        kind: 'Developer',
        file: asset('/downloads/NexaMartPOS-1.4.0-win-x64-dev.zip'),
        size: '16.8 MB',
        hash: '84E3A6FC7D0364C87598DCE1139553CB79F32A8DB06C4FFD39089266A5F29182',
        requires: '.NET 10 Desktop Runtime (x64).',
        note: 'The framework-dependent Debug build. Smaller download, useful for inspecting the shipped assemblies. Excludes local test data.',
      },
    ],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: '46.6 MB download, 119 MB installed',
    reportUrl: asset('/downloads/NexaMartPOS-project-report.pdf'),
  },
  {
    slug: 'job-seeker',
    name: 'Job Seeker',
    tagline: 'Search, match and track applications without an account.',
    summary:
      'A private job search workspace with requirement matching, a drag and drop application board and undo everywhere. Everything stays in your browser.',
    description: [
      'Job Seeker is a fully client-side job search platform with an application tracker. Browse and filter postings, see how your profile matches each requirement, then move applications through a Kanban board.',
      'There is no backend and no account. Saved jobs, notes and application state live in your browser, and every destructive action has an undo toast.',
    ],
    category: 'Productivity',
    categories: ['Productivity', 'Web'],
    platform: 'Web',
    platforms: ['Desktop', 'Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#8A6A22',
    accentSoft: '#F7F0DE',
    icon: 'jobseeker',
    features: [
      {
        title: 'Honest matching',
        body: 'Every requirement is marked covered, partial or gap, with a 0 to 100 match score.',
      },
      {
        title: 'Application board',
        body: 'Drag and drop applications across statuses, or switch to a sortable table view.',
      },
      {
        title: 'Undo everywhere',
        body: 'Status changes, archives and deletes all offer an undo toast.',
      },
      {
        title: 'No accounts',
        body: 'Your profile and applications never leave the browser.',
      },
    ],
    whatsNew: [
      'Board and table views share their filters through the URL.',
      'Interview dates and auto-saved notes on each application.',
      'Company profiles with open roles.',
    ],
    requirements: [
      { label: 'Platform', value: 'Modern browser on desktop or tablet' },
      { label: 'Account', value: 'None required' },
    ],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'Web app',
  },
  {
    slug: 'touchline',
    name: 'Touchline',
    tagline: 'A live fixtures board and demo bet slip for every screen.',
    summary:
      'A responsive sports interface prototype with real ESPN fixtures, deterministic demo odds and a bet slip that follows you from phone to desktop.',
    description: [
      'Touchline explores what a fast, modern sports product feels like when it is designed for everyday bettors: a clear event board, compact odds buttons and an always-reachable bet slip.',
      'It is a UI prototype. It does not accept deposits, place real wagers or pay out winnings. Fixtures come from keyless public feeds, while odds are illustrative and generated deterministically.',
    ],
    category: 'Sports',
    categories: ['Sports', 'Mobile'],
    platform: 'Mobile and web',
    platforms: ['Phone', 'Desktop'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#15382F',
    accentSoft: '#E4EFEA',
    icon: 'touchline',
    features: [
      {
        title: 'Live fixtures',
        body: 'Scores and statuses from public ESPN scoreboards, no API key needed.',
      },
      {
        title: 'Demo odds',
        body: 'Stable generated prices and simulated movement keep the full flow explorable.',
      },
      {
        title: 'Responsive slip',
        body: 'A compact mobile bar, tablet two-column layout and desktop slip rail.',
      },
      {
        title: 'Guest browsing',
        body: 'Every screen works without signing in. Only demo bets need a session.',
      },
    ],
    whatsNew: [
      'Prize system with a growing jackpot and daily draw.',
      'Persisted local sessions and seeded demo accounts.',
      'Automatic light and dark interface.',
    ],
    requirements: [
      { label: 'Platform', value: 'iOS, Android and modern browsers' },
      { label: 'Demo only', value: 'No real money, deposits or payouts' },
    ],
    rating: null,
    ageRating: '18+',
    languages: 'English',
    size: 'Mobile and web',
  },
  {
    slug: 'restaurant-pos',
    name: 'Restaurant POS',
    tagline: 'Orders, tables and receipts for busy service.',
    summary:
      'A desktop restaurant point of sale for orders, tables, menu, inventory and reports. Built as a local-first WinForms app with SQLite, PIN sign-in and role-based staff access.',
    description: [
      'Restaurant POS keeps the dining room and the counter in one desktop workspace. Create orders, assign tables, manage menu items, track customers and handle payments without sending data to a cloud account.',
      'The app is built in the same single-project WinForms style as NexaMart POS: embedded schema, direct SQLite data access, and form-based navigation. It seeds local data on first run so you can explore the flow immediately.',
    ],
    category: 'Business',
    categories: ['Business', 'Food & dining'],
    platform: 'Windows',
    platforms: ['Desktop'],
    version: '2.0.0',
    updated: '3 December 2026',
    firstPublished: '3 December 2026',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'published',
    accent: '#A3411F',
    accentSoft: '#FCEFEA',
    icon: 'restaurant',
    screenshots: [
      {
        src: asset('/screenshots/restaurant/01_dashboard.png'),
        alt: 'Restaurant POS dashboard with daily sales, order counts and low stock alerts',
        caption: 'The dashboard shows sales, open orders and alerts at a glance.',
      },
      {
        src: asset('/screenshots/restaurant/02_pos.png'),
        alt: 'Restaurant POS new order screen with menu items and cart',
        caption: 'Build orders quickly from the menu and send them to payment.',
      },
      {
        src: asset('/screenshots/restaurant/03_orders.png'),
        alt: 'Restaurant POS orders screen with order status workflow',
        caption: 'Track orders and move them through the service workflow.',
      },
      {
        src: asset('/screenshots/restaurant/04_tables.png'),
        alt: 'Restaurant POS tables screen with table capacity and status',
        caption: 'Manage dining tables, sections and availability.',
      },
      {
        src: asset('/screenshots/restaurant/05_menu.png'),
        alt: 'Restaurant POS menu management screen with categories and pricing',
        caption: 'Maintain categories, menu items, prices and availability.',
      },
      {
        src: asset('/screenshots/restaurant/06_customers.png'),
        alt: 'Restaurant POS customers screen with contact details and loyalty points',
        caption: 'Keep customer profiles, spend history and loyalty points.',
      },
      {
        src: asset('/screenshots/restaurant/07_inventory.png'),
        alt: 'Restaurant POS inventory screen with stock levels and restock logging',
        caption: 'Track stock, low-stock thresholds and restocks.',
      },
      {
        src: asset('/screenshots/restaurant/08_reports.png'),
        alt: 'Restaurant POS reports screen with sales summary and top selling items',
        caption: 'Review sales summaries and top-selling items by period.',
      },
    ],
    features: [
      {
        title: 'Table and order flow',
        body: 'Create orders, assign tables, track status and keep service moving from one workspace.',
      },
      {
        title: 'PIN staff sign-in',
        body: 'Local staff accounts use hashed PINs with Admin, Cashier and Waiter roles.',
      },
      {
        title: 'Menu and inventory',
        body: 'Manage categories, menu items, availability, stock levels and restock logs.',
      },
      {
        title: 'Reports and customers',
        body: 'See sales summaries, top sellers, customer profiles and loyalty points.',
      },
    ],
    whatsNew: [
      'Rebuilt as a desktop WinForms application in the NexaMartPOS single-project style.',
      'Added PIN-based local staff authentication with Admin, Cashier and Waiter roles.',
      'Added local SQLite bootstrap with seed data for menu, tables, inventory and users.',
      'Added order workflow, table management, payment dialog, reports and audit logging.',
    ],
    requirements: [
      { label: 'Operating system', value: 'Windows 10 or Windows 11, 64-bit' },
      { label: 'Runtime', value: '.NET 10 Desktop Runtime (x64)' },
      { label: 'Memory', value: '4 GB RAM' },
      { label: 'Storage', value: '250 MB free space' },
      { label: 'Display', value: '1280 x 720 or larger' },
      { label: 'Input', value: 'Keyboard and mouse' },
    ],
    builds: [
      {
        id: 'developer',
        name: 'Developer build',
        kind: 'Developer',
        file: asset('/downloads/RestaurantPOS-2.0.0-win-x64-dev.zip'),
        size: '16.4 MB',
        hash: '0B7A3D6188FBAF91418CD6EA5EC88A5F38082C1A410685ADB2BE809CE14DCAAE',
        requires: '.NET 10 Desktop Runtime (x64).',
        note: 'Framework-dependent Release build. Extract and run RestaurantPOS.exe. Creates its local Data folder on first launch.',
      },
    ],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: '16.4 MB download',
    links: [
      { label: 'Source code', href: 'https://github.com/ogc16/restaurant-pos' },
    ],
  },
  {
    slug: 'remote',
    name: 'remote',
    tagline: 'A universal smart TV remote in your pocket.',
    summary:
      'A React Native + Expo + TypeScript universal smart TV remote app for controlling your TV from a mobile device.',
    description: [
      'remote is a React Native and Expo mobile app built with TypeScript. It is designed as a universal smart TV remote, bringing common remote controls into a simple mobile interface.',
    ],
    category: 'Utilities',
    categories: ['Utilities', 'Mobile'],
    platform: 'Mobile',
    platforms: ['Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#2563EB',
    accentSoft: '#EAF1FF',
    icon: 'remote',
    features: [
      { title: 'Universal control', body: 'Control compatible smart TVs from one mobile app.' },
      { title: 'Mobile first', body: 'Built with React Native and Expo for a native mobile feel.' },
      { title: 'Simple interface', body: 'Keeps common remote actions quick and easy to reach.' },
      { title: 'TypeScript codebase', body: 'Developed with TypeScript for a maintainable app foundation.' },
    ],
    whatsNew: ['Universal smart TV remote experience is in development.'],
    requirements: [{ label: 'Platform', value: 'iOS and Android' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'shopease',
    name: 'ShopEase',
    tagline: 'Grocery and food delivery, made simple.',
    summary:
      'An Expo SDK 54 / React Native 0.81 / TypeScript grocery and food delivery mobile app.',
    description: [
      'ShopEase is a mobile grocery and food delivery app built with Expo SDK 54, React Native 0.81 and TypeScript. It is designed to make browsing, ordering and delivery feel straightforward on mobile.',
    ],
    category: 'Shopping',
    categories: ['Shopping', 'Food & dining', 'Mobile'],
    platform: 'Mobile',
    platforms: ['Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#059669',
    accentSoft: '#E7F7F1',
    icon: 'shopease',
    features: [
      { title: 'Grocery delivery', body: 'Browse and order groceries from your phone.' },
      { title: 'Food delivery', body: 'Order food with a mobile-first delivery flow.' },
      { title: 'Modern stack', body: 'Built with Expo SDK 54, React Native 0.81 and TypeScript.' },
      { title: 'Mobile experience', body: 'Designed for quick shopping on the go.' },
    ],
    whatsNew: ['Grocery and food delivery mobile experience is in development.'],
    requirements: [{ label: 'Platform', value: 'iOS and Android' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'todo',
    name: 'Todo',
    tagline: 'Tasks and time, kept in one place.',
    summary:
      'A Kotlin mobile task and time management app for Android.',
    description: [
      'Todo is a Kotlin Android app focused on task and time management. It is designed to help you track what needs to be done and manage your time from a simple mobile interface.',
    ],
    category: 'Productivity',
    categories: ['Productivity', 'Mobile'],
    platform: 'Android',
    platforms: ['Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#7C3AED',
    accentSoft: '#F1EBFF',
    icon: 'todo',
    features: [
      { title: 'Task tracking', body: 'Capture and manage tasks from your phone.' },
      { title: 'Time management', body: 'Keep an eye on time alongside your to-do list.' },
      { title: 'Android native', body: 'Built with Kotlin for Android devices.' },
      { title: 'Simple focus', body: 'Designed to keep task management clear and lightweight.' },
    ],
    whatsNew: ['Task and time management features are in development.'],
    requirements: [{ label: 'Platform', value: 'Android' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'epay',
    name: 'ePay',
    tagline: 'Mobile shopping with a smooth checkout.',
    summary:
      'A React Native / TypeScript e-commerce mobile app for Android and iOS.',
    description: [
      'ePay is a React Native and TypeScript e-commerce mobile app. It is built for mobile shopping, with an experience designed to work across Android and iOS.',
    ],
    category: 'Shopping',
    categories: ['Shopping', 'Mobile'],
    platform: 'Mobile',
    platforms: ['Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#0E7490',
    accentSoft: '#E8F6F9',
    icon: 'epay',
    features: [
      { title: 'Mobile commerce', body: 'Browse and shop from a mobile-first e-commerce app.' },
      { title: 'Cross platform', body: 'Built with React Native for Android and iOS.' },
      { title: 'TypeScript base', body: 'Developed with TypeScript for a solid app foundation.' },
      { title: 'Checkout flow', body: 'Designed to make mobile purchasing straightforward.' },
    ],
    whatsNew: ['E-commerce mobile experience is in development.'],
    requirements: [{ label: 'Platform', value: 'iOS and Android' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'freshgo',
    name: 'freshgo',
    tagline: 'Fresh groceries and food, delivered.',
    summary:
      'A Flutter / Dart grocery, food, and shopping delivery customer app for Android.',
    description: [
      'freshgo is a Flutter and Dart customer app for grocery, food and shopping delivery. It is designed for customers to browse and place delivery orders from mobile.',
    ],
    category: 'Shopping',
    categories: ['Shopping', 'Food & dining', 'Mobile'],
    platform: 'Android',
    platforms: ['Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#16A34A',
    accentSoft: '#EAF8EE',
    icon: 'freshgo',
    features: [
      { title: 'Customer delivery', body: 'Place grocery, food and shopping delivery orders.' },
      { title: 'Flutter app', body: 'Built with Flutter and Dart for a smooth mobile experience.' },
      { title: 'Everyday essentials', body: 'Designed around everyday delivery needs.' },
      { title: 'Mobile ordering', body: 'Browse and order from your phone.' },
    ],
    whatsNew: ['Customer delivery experience is in development.'],
    requirements: [{ label: 'Platform', value: 'Android' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'fresad',
    name: 'fresad',
    tagline: 'Admin control for the freshgo delivery platform.',
    summary:
      'A Dart admin interface paired with freshgo for managing delivery operations.',
    description: [
      'fresad is the admin interface paired with freshgo. It is built with Dart and designed to support management and operations for the freshgo delivery platform.',
    ],
    category: 'Business',
    categories: ['Business', 'Productivity'],
    platform: 'Web',
    platforms: ['Desktop', 'Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#475569',
    accentSoft: '#EEF2F6',
    icon: 'fresad',
    features: [
      { title: 'Admin interface', body: 'Manage delivery operations from a dedicated admin app.' },
      { title: 'Paired with freshgo', body: 'Built to work alongside the freshgo customer app.' },
      { title: 'Dart codebase', body: 'Developed in Dart as part of the delivery platform.' },
      { title: 'Operational view', body: 'Designed for managing the platform behind the scenes.' },
    ],
    whatsNew: ['Admin interface is in development.'],
    requirements: [{ label: 'Platform', value: 'Desktop and mobile browsers' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'carsales',
    name: 'carsales',
    tagline: 'Browse and manage car sales on mobile.',
    summary:
      'A JavaScript mobile app for car sales.',
    description: [
      'carsales is a JavaScript mobile app focused on car sales. It is designed to bring car listings and sales activity into a mobile experience.',
    ],
    category: 'Shopping',
    categories: ['Shopping', 'Mobile'],
    platform: 'Mobile',
    platforms: ['Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#DC2626',
    accentSoft: '#FDECEC',
    icon: 'carsales',
    features: [
      { title: 'Car listings', body: 'Browse car sales from a mobile app.' },
      { title: 'Mobile access', body: 'Check listings and sales activity on the go.' },
      { title: 'JavaScript app', body: 'Built as a JavaScript mobile application.' },
      { title: 'Simple flow', body: 'Designed for straightforward car sales browsing.' },
    ],
    whatsNew: ['Mobile car sales experience is in development.'],
    requirements: [{ label: 'Platform', value: 'Mobile' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'minibook',
    name: 'minibook',
    tagline: 'Property, tenancy and bookkeeping in one app.',
    summary:
      'A TypeScript mobile property/tenancy and multi-currency bookkeeping app.',
    description: [
      'minibook is a TypeScript mobile app for property and tenancy management, with multi-currency bookkeeping. It is designed to keep rental records and finances organized from your phone.',
    ],
    category: 'Finance',
    categories: ['Finance', 'Business', 'Mobile'],
    platform: 'Mobile',
    platforms: ['Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#0F766E',
    accentSoft: '#E8F6F4',
    icon: 'minibook',
    features: [
      { title: 'Property and tenancy', body: 'Track property and tenancy details in one place.' },
      { title: 'Multi-currency bookkeeping', body: 'Record finances across multiple currencies.' },
      { title: 'TypeScript mobile app', body: 'Built with TypeScript for mobile use.' },
      { title: 'Organized records', body: 'Keep rental and bookkeeping records together.' },
    ],
    whatsNew: ['Property, tenancy and bookkeeping features are in development.'],
    requirements: [{ label: 'Platform', value: 'Mobile' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'epa',
    name: 'epa',
    tagline: 'Customer, rider and vendor apps in one suite.',
    summary:
      'A Flutter / Dart 3-app suite covering customer, rider, and vendor roles.',
    description: [
      'epa is a Flutter and Dart app suite with three role-based apps: customer, rider and vendor. It is designed to cover the key sides of a delivery or service platform.',
    ],
    category: 'Business',
    categories: ['Business', 'Mobile'],
    platform: 'Mobile',
    platforms: ['Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#9333EA',
    accentSoft: '#F4EBFF',
    icon: 'epa',
    features: [
      { title: 'Three role apps', body: 'Separate experiences for customer, rider and vendor roles.' },
      { title: 'Flutter suite', body: 'Built with Flutter and Dart across the app suite.' },
      { title: 'Connected workflow', body: 'Designed so each role fits into the same platform.' },
      { title: 'Mobile focused', body: 'Built for role-based mobile use.' },
    ],
    whatsNew: ['Customer, rider and vendor app suite is in development.'],
    requirements: [{ label: 'Platform', value: 'iOS and Android' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'delivery-app',
    name: 'DeliveryApp',
    tagline: 'Parcel delivery across iOS, Android and browser.',
    summary:
      'A TypeScript parcel delivery platform for iOS, Android, and browser.',
    description: [
      'DeliveryApp is a TypeScript parcel delivery platform built for iOS, Android and browser. It is designed to support parcel delivery workflows across devices.',
    ],
    category: 'Business',
    categories: ['Business', 'Mobile'],
    platform: 'Mobile and web',
    platforms: ['Phone', 'Desktop'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#0284C7',
    accentSoft: '#E8F5FC',
    icon: 'deliveryapp',
    features: [
      { title: 'Cross-device delivery', body: 'Use the platform on iOS, Android and browser.' },
      { title: 'Parcel workflows', body: 'Designed around parcel delivery operations.' },
      { title: 'TypeScript platform', body: 'Built with TypeScript across supported platforms.' },
      { title: 'Accessible anywhere', body: 'Works across mobile and desktop surfaces.' },
    ],
    whatsNew: ['Parcel delivery platform is in development.'],
    requirements: [{ label: 'Platform', value: 'iOS, Android and modern browsers' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
  {
    slug: 'fitness-app',
    name: 'FitnessApp',
    tagline: 'Track fitness with a mobile-first experience.',
    summary:
      'An Expo / React Native / TypeScript fitness tracking app.',
    description: [
      'FitnessApp is a fitness tracking mobile app built with Expo, React Native and TypeScript. It is designed to help users track fitness activity from a clean mobile experience.',
    ],
    category: 'Health & fitness',
    categories: ['Health & fitness', 'Mobile'],
    platform: 'Mobile',
    platforms: ['Phone'],
    version: 'In development',
    updated: 'Coming soon',
    firstPublished: 'Coming soon',
    price: 'Free',
    publisher: 'Nexa Store',
    status: 'coming-soon',
    accent: '#EA580C',
    accentSoft: '#FFF0E8',
    icon: 'fitnessapp',
    features: [
      { title: 'Fitness tracking', body: 'Track fitness activity from your mobile device.' },
      { title: 'Expo and React Native', body: 'Built with Expo, React Native and TypeScript.' },
      { title: 'Mobile first', body: 'Designed for quick daily fitness check-ins.' },
      { title: 'Clean experience', body: 'Focused on a simple, usable tracking flow.' },
    ],
    whatsNew: ['Fitness tracking experience is in development.'],
    requirements: [{ label: 'Platform', value: 'iOS and Android' }],
    rating: null,
    ageRating: 'Everyone',
    languages: 'English',
    size: 'TBA',
  },
];

export const getApp = (slug: string) => apps.find((app) => app.slug === slug);

export const publishedApps = apps.filter((app) => app.status === 'published');
export const upcomingApps = apps.filter((app) => app.status === 'coming-soon');

export const categories = Array.from(
  new Set(apps.flatMap((app) => app.categories)),
).sort((a, b) => a.localeCompare(b));

export const categoryCounts = categories.map((category) => ({
  name: category,
  count: apps.filter((app) => app.categories.includes(category)).length,
}));

export const platformGroups = ['Phone', 'Desktop'] as const;
export type PlatformGroup = (typeof platformGroups)[number];
