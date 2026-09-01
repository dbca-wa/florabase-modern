# Modern FloraBase

A modern React + Django implementation of the FloraBase application.

## Project Structure

-   `frontend/` - React application with Vite, TypeScript, Tailwind CSS v4, and shadcn/ui
-   `backend/` - Django REST API with PostgreSQL conenction
-   `docs/` - Any Project documentation will be going here down the line

## Technology Stack

### Frontend

-   React 19 with TypeScript
-   Vite for build tooling
-   Tailwind CSS v4 + shadcn/ui for styling
-   React Router for routing
-   Axios with TanStack Query for data fetching and caching

### Backend

-   Django 5 with Django REST Framework
-   PostgreSQL database
-   JWT authentication

### Database

-   PostgreSQL 18 connected to Django
-   Psycopg 3

### Media & Deployment

-   Azure Storage
-   Rancher
-   Docker
-   Kubernetes

## Getting Started

See the individual README files in `frontend/` and `backend/` directories for setup instructions.

## Reference

The original PHP application is gitignored, get a copy if you are cloning as well as any required data and config to run

## Deployment

The frontend is containerised and deployed to Kubernetes, following the same
approach as the other DBCA apps.

### Container image

```bash
# Build the frontend image
docker build -t ghcr.io/dbca-wa/florabase-frontend:local ./frontend
```

The image is a multi-stage bun build that serves the built SPA from a small Bun
static server (`frontend/server.js`) on port 3000.

### CI/CD

- `test.yml` runs the frontend tests with coverage on pull requests.
- `deploy-staging.yml` builds and publishes `florabase-frontend:test` on pushes to
  `staging`.
- `deploy-prod.yml` builds and publishes the versioned/`latest` image on release,
  then bumps the prod kustomize image tag.

### Kubernetes (kustomize)

```bash
# Render an environment
kubectl kustomize kustomize/overlays/test
kubectl kustomize kustomize/overlays/prod
```

Each overlay needs a real `.env` (copy from `.env.example`). Real `.env` files are
gitignored and provided out-of-band; never commit secrets.

> The backend is not part of the current deployment. The deployment, service,
> ingress, and network policy include marked insertion points for the backend
> container and its routes, to be added once the backend exists.
