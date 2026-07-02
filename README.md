# orchestrate-demo-app

A tiny zero-dependency Node web server used to demo Orchestrate Studio's self-hosted
CI/CD pipeline (checkout → docker build → Trivy scan → deploy to Render).

- `GET /`        → HTML landing page
- `GET /health`  → `{ "status": "ok" }`

Binds to `process.env.PORT` (Render sets this) or `3000` locally.

## Run locally
```
docker build -t orchestrate-demo-app .
docker run --rm -p 3000:3000 orchestrate-demo-app
# open http://localhost:3000
```
