# Dental Profile

A modern Next.js dental profile application built with TypeScript, Tailwind CSS, Bun support, and Cloudflare Workers integration.

## Getting Started

### Using Bun (Recommended)
```bash
# Install dependencies
bun install

# Run development server
bun run dev:bun

# Build for production
bun run build:bun

# Start production server
bun run start:bun
```

### Using npm (Alternative)
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Cloudflare Workers
```bash
# Start worker in development mode
npm run worker:dev
# or
bun run worker:dev

# Deploy to Cloudflare Workers
npm run worker:deploy
# or
bun run worker:deploy

# Generate TypeScript types
npm run worker:types
# or
bun run worker:types
```

Open [http://localhost:3000](http://localhost:3000) for Next.js app or [http://localhost:8787](http://localhost:8787) for Cloudflare Worker.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Features

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Bun** support for faster development
- **Cloudflare Workers** for edge computing
- **ESLint** for code quality
- **Turbopack** for fast builds

## Scripts

### Next.js
- `dev:bun` - Start development server with Bun
- `build:bun` - Build for production with Bun
- `start:bun` - Start production server with Bun
- `dev` - Start development server with npm
- `build` - Build for production with npm
- `start` - Start production server with npm
- `lint` - Run ESLint

### Cloudflare Workers
- `worker:dev` - Start worker in development mode
- `worker:deploy` - Deploy worker to Cloudflare
- `worker:types` - Generate TypeScript types

## Project Structure

- `src/app/` - Next.js App Router pages and layouts
- `src/components/` - Reusable React components
- `src/lib/` - Utility functions and configurations
- `src/worker.ts` - Cloudflare Worker entry point
- `wrangler.toml` - Cloudflare Workers configuration
- `public/` - Static assets

## Cloudflare Workers

The application includes a Cloudflare Worker that provides:
- API endpoints for dental profile data
- CORS support
- Environment-specific configurations
- TypeScript type safety

See [CLOUDFLARE_DEPLOYMENT.md](./CLOUDFLARE_DEPLOYMENT.md) for detailed deployment instructions.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
