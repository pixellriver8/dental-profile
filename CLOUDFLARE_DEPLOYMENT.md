# Cloudflare Workers Deployment Guide

This guide explains how to deploy the Dental Profile application to Cloudflare Workers.

## Prerequisites

1. **Cloudflare Account**: Sign up at [cloudflare.com](https://cloudflare.com)
2. **Wrangler CLI**: Already installed as a dev dependency
3. **Authentication**: Login to Cloudflare

## Setup

### 1. Authenticate with Cloudflare

```bash
# Login to your Cloudflare account
npx wrangler auth login

# Or use API token (recommended for CI/CD)
npx wrangler auth login --api-token
```

### 2. Configure Environment

Edit `wrangler.toml` to match your Cloudflare account:

```toml
name = "dental-profile"
main = "src/worker.ts"
compatibility_date = "2024-01-01"
compatibility_flags = ["nodejs_compat"]

# Add your account ID (optional but recommended)
account_id = "your-account-id-here"

# Environment variables
[vars]
ENVIRONMENT = "production"
```

### 3. Generate TypeScript Types

```bash
# Generate types based on your wrangler.toml configuration
npm run worker:types
# or
bun run worker:types
```

## Development

### Local Development

```bash
# Start the worker in development mode
npm run worker:dev
# or
bun run worker:dev
```

The worker will be available at `http://localhost:8787`

### Test API Endpoints

- **Health Check**: `GET /api/health`
- **Get Profile**: `GET /api/profile`
- **Update Profile**: `POST /api/profile`

Example:
```bash
curl http://localhost:8787/api/health
```

## Deployment

### Deploy to Workers

```bash
# Deploy to production
npm run worker:deploy
# or
bun run worker:deploy
```

### Deploy to Preview Environment

```bash
# Deploy to preview (temporary URL)
npx wrangler deploy --env preview
```

## Configuration Options

### Environment Variables

Add custom environment variables in `wrangler.toml`:

```toml
[vars]
API_URL = "https://api.example.com"
DEBUG = "true"

[env.production.vars]
API_URL = "https://api.production.com"
DEBUG = "false"
```

### KV Storage

For key-value storage:

```toml
[[kv_namespaces]]
binding = "CACHE"
id = "your-kv-namespace-id"
preview_id = "your-preview-kv-namespace-id"
```

### D1 Database

For SQL database:

```toml
[[d1_databases]]
binding = "DB"
database_name = "dental-profile-db"
database_id = "your-database-id"
```

### R2 Storage

For object storage:

```toml
[[r2_buckets]]
binding = "ASSETS"
bucket_name = "dental-profile-assets"
```

## Integration with Next.js

### Option 1: Worker as API Gateway

Use the Cloudflare Worker as an API gateway while keeping Next.js on another platform.

### Option 2: Full Stack on Workers

Deploy the entire Next.js application to Cloudflare Pages with Workers functions:

1. Build your Next.js app:
   ```bash
   npm run build
   ```

2. Deploy to Cloudflare Pages:
   ```bash
   npx wrangler pages deploy out --project-name dental-profile
   ```

### Option 3: Hybrid Approach

- Static assets on Cloudflare Pages
- API endpoints on Cloudflare Workers
- Database on Cloudflare D1

## Monitoring

### View Logs

```bash
# View real-time logs
npx wrangler tail

# View logs for specific environment
npx wrangler tail --env production
```

### Analytics

Visit your Cloudflare dashboard to view:
- Request analytics
- Error rates
- Performance metrics

## Security

### Secrets Management

Store sensitive data as secrets:

```bash
# Set a secret
npx wrangler secret put API_KEY

# List secrets
npx wrangler secret list

# Delete a secret
npx wrangler secret delete API_KEY
```

### CORS Configuration

The worker includes CORS headers. Customize as needed in `src/worker.ts`:

```typescript
headers: {
  'Access-Control-Allow-Origin': 'https://yourdomain.com',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}
```

## Troubleshooting

### Common Issues

1. **TypeScript Errors**: Run `npm run worker:types` to regenerate types
2. **Build Failures**: Check `wrangler.toml` configuration
3. **Runtime Errors**: Use `npx wrangler tail` to view logs
4. **Permission Issues**: Ensure proper API tokens and account access

### Debug Mode

Enable debug logging:

```bash
npx wrangler dev --log-level debug
```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Deploy to Cloudflare Workers

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: npm ci
      - name: Deploy to Cloudflare Workers
        run: npx wrangler deploy --api-token ${{ secrets.CLOUDFLARE_API_TOKEN }}
```

## Resources

- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Wrangler CLI Documentation](https://developers.cloudflare.com/workers/wrangler/)
- [Workers TypeScript Guide](https://developers.cloudflare.com/workers/languages/typescript/)
- [Cloudflare Pricing](https://www.cloudflare.com/products/workers/pricing/)
