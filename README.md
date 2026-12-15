# acmedesk-security-lab

AcmeDesk Security Engineering Lab repository.

## Structure

- `frontend/` — Frontend application
- `backend/` — Express + TypeScript API
- `database/` — Database schemas and migrations
- `security/` — Security reports, detections, and tests
- `docs/` — Documentation

## Quick Start (Backend)

```bash
cd backend
npm install
npm run dev
```

Verify health endpoint:

```bash
curl -i http://localhost:3000/api/health
```
