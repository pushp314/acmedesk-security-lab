# Learning Ledger

## Task D — Think like a security engineer

### 1. Why does an application need a health-check endpoint?
A health-check endpoint (e.g., `GET /api/health`) allows load balancers, container orchestrators (like Kubernetes or Docker Compose), and uptime monitors to verify that the service process is running and able to handle requests, enabling automated restarts or traffic routing decisions.

### 2. What information should a health-check endpoint never expose?
It should never expose sensitive or internal details such as:
- Stack traces, internal file paths, or unhandled error messages
- Database connection strings, credentials, API keys, or environment variables
- Exact software/framework/OS versions or internal infrastructure topology (e.g., internal IPs, hostnames)

### 3. What is the difference between binding a service to `127.0.0.1` and `0.0.0.0`?
- `127.0.0.1` (loopback) restricts the service to connections originating from the same host only. External machines on the network cannot reach it.
- `0.0.0.0` binds to all available network interfaces on the host, making the service reachable from other machines on the local network or the internet (subject to firewall rules).

### 4. Should PostgreSQL's port be accessible directly from the internet?
No. PostgreSQL (port `5432`) should not be exposed directly to the public internet. Direct exposure increases the attack surface for brute-force attacks, credential stuffing, and database-specific vulnerabilities. It should be bound to localhost or an isolated internal network, accessible only to trusted application servers or via an encrypted tunnel/VPN.

### 5. Why should `.env` be excluded from Git but `.env.example` be included?
- `.env` contains real secrets (passwords, API keys, tokens) and environment-specific configuration; committing it to Git risks leaking credentials in repository history.
- `.env.example` contains only placeholder keys and non-sensitive defaults, documenting what environment variables the application requires so other developers can set up their own `.env` safely.
