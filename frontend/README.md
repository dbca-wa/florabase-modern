# Modern FloraBase Frontend

React application built with Vite, TypeScript, Tailwind CSS v4, and shadcn/ui.

## Technology Stack

-   **React 19** with TypeScript
-   **Vite** for build tooling and development server
-   **Tailwind CSS v4** for styling
-   **shadcn/ui** for UI components
-   **React Router** for routing
-   **TanStack Query** for server state and data fetching
-   **MobX** for client-side state management
-   **axios** as the HTTP client, wrapped by a shared `apiClient`

## Project Structure

```
src/
├── app/                    # Application-level configuration
├── shared/                 # Shared utilities and components
├── features/               # Feature-based organization
├── pages/                  # Page components
├── __tests__/              # Testing infrastructure
└── assets/                 # Static assets
```

## Getting Started

### Prerequisites

-   Bun package manager
-   Node.js 18+

### Installation

```bash
bun install
```

### Development

```bash
bun run dev
```

Copy `.env.example` to `.env.local` first. Two data modes are available:

-   **Mock API** (default in `.env.example`): set `VITE_USE_MOCK=true` to run
    against the in-browser mock (MSW) with seeded fixtures. No backend needed.
    A "Mock API enabled" line is logged to the console on startup.
-   **Real backend**: set `VITE_USE_MOCK=false` (or leave it unset) and point
    `VITE_DEV_BACKEND_API_URL` at the running API. The same requests then hit the
    real backend with no code change.

### Testing

```bash
bun run test
```

Tests run against the same mock handlers used in the browser.

### Build

```bash
bun run build
```

### Preview

```bash
bun run preview
```

## Architecture

This frontend follows a domain-driven design approach with:

-   **Feature-based organization**: Each feature has its own components, hooks, services, etc.
-   **Shared utilities**: Common components and utilities are shared across features
-   **Type safety**: Full TypeScript coverage
-   **Modern tooling**: Latest versions of React, Vite, and related tools

## Adding Components

Use shadcn/ui to add new components:

```bash
bunx shadcn@latest add [component-name]
```

Components will be added to `src/shared/components/ui/` and should be exported from the index file.
