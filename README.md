# Cloudflare Workers + React Template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/radwnkhn/rost)

A production-ready full-stack template combining a modern React frontend with Cloudflare Workers backend, Durable Objects for persistent storage, and Hono for routing.

## Description

This template provides everything needed to build scalable web applications on Cloudflare's global network. It features a React + Vite frontend with TypeScript, a robust Workers API layer, entity-based storage via Durable Objects, and beautiful UI components from shadcn/ui.

The architecture supports multi-entity storage, indexed listing, transactional updates, and seamless client-server communication out of the box.

## Key Features

- **Full-stack TypeScript** setup with shared types between frontend and backend
- **Durable Objects** for stateful, persistent entity storage with built-in indexing
- **Hono-powered API** with CORS, logging, and structured error handling
- **React frontend** with Vite, TanStack Query, React Router, and Tailwind CSS
- **shadcn/ui + Radix** component library with dark mode support
- **Seeding and pagination** utilities for lists and entities
- **Client error reporting** endpoint for production monitoring
- **Ready-to-deploy** Cloudflare Workers configuration

## Technology Stack

- **Frontend**: React 18, Vite 6, TypeScript, Tailwind CSS, TanStack React Query, React Router 6, shadcn/ui, Framer Motion, Sonner, Lucide icons
- **Backend**: Cloudflare Workers, Hono, Durable Objects (SQLite-backed), TypeScript
- **Build & Deploy**: Wrangler, Bun, ESLint, PostCSS
- **Shared**: Zod schemas, Immer for state, date-fns, UUID

## Getting Started

### Prerequisites

- Bun (recommended) or Node.js 18+
- A Cloudflare account (for deployment)

### Installation

Clone the repository and install dependencies using Bun:

```bash
bun install
```

### Development

Start the local development server:

```bash
bun run dev
```

The app will be available at `http://localhost:3000` (or the port specified by the `PORT` environment variable).

The development server automatically serves both the React frontend and the Workers API with hot reloading.

### Building

Create a production build:

```bash
bun run build
```

Preview the production build locally:

```bash
bun run preview
```

## Usage

### API Endpoints

The template includes example routes demonstrating the entity system:

- `GET /api/health` — Health check
- `GET /api/users` — List users (paginated)
- `POST /api/users` — Create a new user
- `GET /api/chats` — List chat boards
- `POST /api/chats` — Create a chat board
- `GET /api/chats/:chatId/messages` — List messages for a chat
- `POST /api/chats/:chatId/messages` — Send a message

Additional bulk delete endpoints are also provided.

### Entities

Extend the provided `Entity` and `IndexedEntity` base classes in `worker/entities.ts` to add new data models. The system automatically handles versioning, CAS updates, and index maintenance.

### Frontend

The React app is located in `src/`. Replace `src/pages/HomePage.tsx` with your actual application UI. All components, hooks, and utilities follow modern React patterns.

## Deployment

Deploy to Cloudflare Workers with a single command:

```bash
bun run deploy
```

This runs a production build and deploys via Wrangler.

For custom domain configuration, environment variables, or Durable Object migrations, edit `wrangler.jsonc` before deploying.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/radwnkhn/rost)

## Scripts

| Command            | Description                          |
|--------------------|--------------------------------------|
| `bun run dev`      | Start development server             |
| `bun run build`    | Build for production                 |
| `bun run preview`  | Preview production build             |
| `bun run deploy`   | Build and deploy to Cloudflare       |
| `bun run lint`     | Run ESLint                           |
| `bun run cf-typegen` | Generate Cloudflare Workers types |

## Contributing

Contributions are welcome. Please open an issue or pull request with a clear description of changes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.