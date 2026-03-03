# Velocity Digital - Utility Website Portfolio

Three simple, ad-monetized utility websites built with Next.js and deployed on Cloudflare Pages.

## Sites

1. **FreelanceTaxCalculator.com** - Tax calculators for 1099 contractors
2. **TelecomSavingsCalc.com** - Business telecom cost comparison
3. **ConstructionCalculator.net** - Construction calculators

## Architecture

```
velocity-digital/
├── components/           # Shared React components
│   ├── Calculator.js     # Reusable calculator UI
│   ├── Layout.js         # Site layout with header/footer
│   ├── SEO.js            # Meta tags and schema markup
│   └── AdSense.js        # Google AdSense integration
│
├── styles/
│   └── global.css        # Shared styles (if needed)
│
└── sites/                # Individual site packages
    ├── freelance-tax/
    ├── telecom-savings/
    └── construction/
```

## Tech Stack

- **Framework:** Next.js 14 (static export)
- **Hosting:** Cloudflare Pages (free)
- **Styling:** CSS-in-JS (styled-jsx)
- **Ads:** Google AdSense

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone repo
git clone https://github.com/rockymountaingator/velocity-digital.git
cd velocity-digital

# Install dependencies
npm install
```

### Development

```bash
# Run freelance tax site
npm run dev:freelance

# Run telecom savings site
npm run dev:telecom

# Run construction site
npm run dev:construction
```

### Build

```bash
# Build all sites
npm run build:freelance
npm run build:telecom
npm run build:construction
```

## Adding a New Site

1. Copy `sites/_template/` to `sites/new-site-name/`
2. Update `site.config.json` with site details
3. Add calculators in `pages/`
4. Add npm scripts to root `package.json`
5. Deploy to Cloudflare Pages

## Deployment

Each site deploys independently to Cloudflare Pages:

1. Connect GitHub repo to Cloudflare Pages
2. Set build command: `npm run build:sitename`
3. Set output directory: `out`
4. Add custom domain

## Environment Variables

Create `.env.local` in each site folder:

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_ADSENSE_SLOT_HEADER=1234567890
NEXT_PUBLIC_ADSENSE_SLOT_CONTENT=1234567890
NEXT_PUBLIC_ADSENSE_SLOT_FOOTER=1234567890
```

## Ad Placement Strategy

- **Header ad:** Below navigation (responsive)
- **In-content ad:** Between calculator and results
- **Below content:** After results (responsive)
- **Mobile anchor:** Bottom sticky (auto by AdSense)

Max 3-4 ads per page for good UX.

## License

Private - All rights reserved
