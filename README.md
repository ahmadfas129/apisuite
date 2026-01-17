# APISuite - The Ultimate API Marketplace

APISuite is a comprehensive API marketplace platform built with Next.js, TypeScript, Tailwind CSS, Prisma, and PostgreSQL. It provides a platform for API providers to publish their APIs and for developers to discover, test, and subscribe to APIs.

![APISuite Screenshot](./public/images/apisuite-screenshot.png)

## Features

- **API Marketplace**: Browse, search, and filter APIs by category, popularity, and more
- **API Detail Pages**: View comprehensive documentation for each API
- **API Testing Console**: Test API endpoints directly from the browser
- **User Authentication**: Secure authentication with NextAuth.js
- **User Dashboards**: Separate dashboards for consumers and providers
- **Admin Panel**: Role-based access control for platform administrators
- **API Key Management**: Generate and manage API keys for subscribed APIs
- **Rate Limiting**: Control API usage based on subscription plans
- **Stripe Integration**: Process payments for API subscriptions
- **Analytics**: Track API usage and performance
- **SEO Optimizations**: Improve search engine visibility

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Authentication**: NextAuth.js with JWT
- **Database**: PostgreSQL with Prisma ORM
- **Payment Processing**: Stripe
- **Analytics**: Custom analytics with PostgreSQL
- **Deployment**: Vercel (recommended)

## Prerequisites

- Node.js 18.x or later
- PostgreSQL 14.x or later
- Stripe account (for payment processing)
- Redis (for rate limiting, optional)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/apisuite.git
cd apisuite
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the `.env.example` file to `.env.local` and fill in the required values:

```bash
cp .env.example .env.local
```

Required environment variables:

```
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/apisuite"

# NextAuth
NEXTAUTH_SECRET="your-nextauth-secret"
NEXTAUTH_URL="http://localhost:3000"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Redis (optional, for rate limiting)
UPSTASH_REDIS_REST_URL="https://..."
UPSTASH_REDIS_REST_TOKEN="..."

# Application
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Set up the database

```bash
# Generate Prisma client
npx prisma generate

# Create database tables
npx prisma migrate dev --name init
```

### 5. Seed the database (optional)

```bash
npx prisma db seed
```

### 6. Start the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
apisuite/
├── prisma/                  # Prisma schema and migrations
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── api/             # API routes
│   │   ├── admin/           # Admin panel
│   │   ├── apis/            # API marketplace
│   │   ├── dashboard/       # User dashboards
│   │   └── ...
│   ├── components/          # React components
│   │   ├── ui/              # UI components
│   │   └── ...
│   ├── lib/                 # Utility functions
│   │   ├── prisma.ts        # Prisma client
│   │   ├── api-keys.ts      # API key management
│   │   ├── analytics.ts     # Analytics utilities
│   │   ├── stripe.ts        # Stripe integration
│   │   └── ...
│   ├── middleware/          # Next.js middleware
│   │   └── rate-limit.ts    # Rate limiting middleware
│   ├── styles/              # Global styles
│   └── types/               # TypeScript type definitions
└── ...
```

## Authentication

APISuite uses NextAuth.js for authentication. The following authentication methods are supported:

- Email/Password
- OAuth providers (can be configured)

### Default Admin Account

During development, you can use the following admin account:

- Email: `admin@apisuite.org`
- Password: `Admin@12345`

## API Key Management

API keys are used to authenticate API requests. Users can generate API keys for APIs they have subscribed to. API keys are hashed before being stored in the database for security.

## Rate Limiting

Rate limiting is implemented using Redis. Each subscription plan has a different rate limit:

- Free: 100 requests per hour
- Standard: 1,000 requests per hour
- Premium: 10,000 requests per hour

## Stripe Integration

Stripe is used for processing payments for API subscriptions. The following Stripe features are used:

- Checkout Sessions for one-time payments
- Subscription management
- Webhooks for subscription status updates

## Deployment

### Deploying to Vercel

The easiest way to deploy APISuite is to use Vercel:

1. Create a new project on Vercel
2. Connect your GitHub repository
3. Configure environment variables
4. Deploy

### Other Deployment Options

You can also deploy APISuite to other platforms that support Next.js:

- AWS Amplify
- Netlify
- Self-hosted (Node.js server)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
