# Access Request Management

An internal access request management tool where employees request access to systems, tools, and environments, and approvers review those requests with company policy and requester profile context.

## Tech Stack

- **Monorepo**: Turborepo with npm workspaces
- **Backend**: Fastify, SQLite (via Kysely query builder)
- **Frontend**: React (Vite), Shadcn UI (Tailwind v4), TanStack React Query
- **Auth**: JWT-based (username + password)

## Getting Started

### Prerequisites

- Node.js >= 20
- npm

### Setup

```bash
npm install
npm run seed
npm run dev
```

This starts both the API server (port 3001) and the frontend dev server (port 5173). The frontend proxies `/api` requests to the backend.

### Seed Data

All users have the password: `password123`

| Username | Name          | App Role  | Business Role               | Department       |
| -------- | ------------- | --------- | --------------------------- | ---------------- |
| admin    | Admin User    | admin     | IT Administrator            | IT               |
| alice    | Alice Manager | approver  | Engineering Manager         | Engineering      |
| bob      | Bob Engineer  | requester | Backend Engineer            | Engineering      |
| carol    | Carol Support | requester | Customer Support Specialist | Customer Support |

**Systems / tools**: GitHub, Datadog, Salesforce, Production Database, Admin Console

**Access scopes / environments**: Organization, Production, Customer Data, Internal Tools

The seed also creates sample access requests in various states (pending, approved, rejected).

## Project Structure

```
├── apps/
│   ├── api/          Fastify backend
│   └── web/          React frontend
└── packages/
    ├── shared/       Shared TypeScript types
    └── ui/           Shadcn UI components
```

## What's Implemented

- User authentication (login, JWT session, protected routes)
- Access requests dashboard (list view with status, requester, system/tool, scope, and requested permission)
- Backend API routes for reading users, resources, environments, and access requests
- Seed data for demo/development

## Assignment Focus

The starter intentionally does not include the create-request flow, approval flow, policy knowledge base, or AI assessment workflow. See [ASSIGNMENT.md](./ASSIGNMENT.md) for the implementation tasks.
