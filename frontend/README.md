# Next.js Frontend

This is the Next.js frontend for the project.

## Requirements

- Node.js >= 18
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Copy the environment file:
```bash
cp .env.example .env.local
```

3. Configure your environment variables in `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm run dev
# or
yarn dev
```

The frontend will be available at `http://localhost:3000`

## Project Structure

```
src/
├── app/              # Next.js App Router pages
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles
├── components/       # Reusable React components
├── hooks/            # Custom React hooks
├── lib/              # Utility functions and API client
│   └── api.ts        # Axios API client configuration
└── types/            # TypeScript type definitions
    └── index.ts      # Shared types
```

## API Integration

The frontend is configured to proxy API requests to the Laravel backend through `next.config.js`. This avoids CORS issues during development.

For production, update the `NEXT_PUBLIC_API_URL` in your environment variables.

## Technologies

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Axios for API calls
