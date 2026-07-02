const http = require("http");
const os = require("os");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", uptime: process.uptime() }));
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`<!doctype html>
<html>
  <head><meta charset="utf-8"><title>Orchestrate Studio Demo</title></head>
  <body style="font-family:system-ui,sans-serif;text-align:center;padding-top:80px;background:#0b1020;color:#e6ecff">
    <h1>🚀 Deployed by Orchestrate Studio</h1>
    <p>This container was <b>built, scanned (Trivy), and deployed</b> by a self-hosted CI/CD pipeline.</p>
    <p style="color:#8aa">host: ${os.hostname()} &middot; ${new Date().toISOString()}</p>
    <p style="color:#8aa">health check: <a style="color:#6cf" href="/health">/health</a></p>
  </body>
</html>`);
});

server.listen(PORT, "0.0.0.0", () => console.log(`listening on ${PORT}`));
