# Kadima Marketing Site

Marketing landing page for Kadima - an AI business partner platform for early stage startups.

Built with **Next.js 16**, **Tailwind CSS**, and deployed on **AWS using SST + OpenNext**.

## Architecture

This is a monorepo using **npm workspaces** with the following structure:

```
kadima-marketing/
├── apps/
│   └── site/                 # Next.js marketing site
├── packages/
│   ├── config/              # Shared configuration
│   └── shared-ui/           # Shared UI components
├── deploy/                  # Deployment utilities
└── package.json             # Root workspace config
```

## Development

### Setup

```bash
npm install
```

### Local Development

Run the development server:

```bash
npm run dev:site
```

Visit `http://localhost:3000` to see the site.

### Building

Build for production:

```bash
npm run build:site
```

## Deployment

### With SST (AWS)

This project uses **SST** with **OpenNext** for AWS Lambda deployment.

#### Prerequisites

- AWS credentials configured
- Node.js 20+
- Docker (for local SST development)

#### Deploy to Production

```bash
cd apps/site
npm run sst:deploy -- --stage prod
```

#### Deploy to Staging

```bash
cd apps/site
npm run sst:deploy -- --stage staging
```

#### Local SST Development

Test locally with AWS Lambda environment:

```bash
npm run sst:dev:site
```

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

Key variables:
- `APP_STAGE`: Application environment (dev, staging, prod)
- `ROOT_DOMAIN`: Domain (default: kadimabot.com)
- `ONBOARDING_EMAIL`: Email to receive signups
- `SMTP_*`: Email configuration for production

## Project Structure

### `apps/site`

Next.js 16 application with:
- **App Router** with dynamic routing
- **Tailwind CSS** for styling
- **TypeScript** for type safety
- **API Routes** for backend functionality

Key files:
- `app/layout.tsx` - Root layout
- `app/page.tsx` - Marketing homepage
- `app/api/subscribe/route.ts` - Early access form handler
- `sst.config.ts` - AWS SST configuration
- `next.config.ts` - Next.js configuration

### `deploy/site-domain.ts`

Domain resolution utility for multi-stage deployments:
- Production: `www.kadimabot.com`
- Staging: `www.staging.kadimabot.com`
- Dev: `www.dev.kadimabot.com`

## Scripts

```bash
# Development
npm run dev:site              # Run dev server

# Building
npm run build:site            # Build for production

# SST
npm run sst:dev:site          # Local Lambda development
npm run sst:build:site        # Build for deployment
npm run sst:deploy:site       # Deploy to AWS

# Project-wide
npm run lint                  # Lint all packages
npm run typecheck             # Type check all packages
```

## Deployment Instructions

### Step 1: DNS Setup

Point your domain to AWS:
- Create CNAME records for the domain
- See SST outputs for CloudFront domain

### Step 2: Environment Variables

Set environment variables in AWS Systems Manager Parameter Store or Vercel/AWS Lambda:

```
APP_STAGE=prod
ROOT_DOMAIN=kadimabot.com
ONBOARDING_EMAIL=onboarding@kadimabot.com
SMTP_HOST=...
SMTP_PORT=...
```

### Step 3: Deploy

```bash
npm run sst:deploy:site -- --stage prod
```

### Step 4: Verify

Visit `https://www.kadimabot.com` and test the early access form.

## Email Configuration

### Development/Testing

Without SMTP configuration, form submissions are logged to the console.

### Production

For email delivery, configure SMTP:

```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=<your-sendgrid-key>
SMTP_FROM=noreply@kadimabot.com
```

## Monitoring

SST provides CloudWatch logs:
```bash
sst logs -a apps/site --stage prod
```

## Support

For issues or questions, contact the engineering team or open an issue in the repository.
