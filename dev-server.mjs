import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8080);

// Load .env.local and .env into process.env without overwriting existing shell env vars
function loadEnvFile(filename) {
  const fullPath = path.join(ROOT, filename);
  if (!fs.existsSync(fullPath)) return;
  const lines = fs.readFileSync(fullPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx < 1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined || process.env[key] === "") {
      process.env[key] = val;
    }
  }
}

loadEnvFile(".env.local");
loadEnvFile(".env");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

function wrapRes(nodeRes) {
  return {
    statusCode: 200,
    setHeader(k, v) { nodeRes.setHeader(k, v); },
    status(code) { this.statusCode = code; nodeRes.statusCode = code; return this; },
    json(data) {
      if (!nodeRes.headersSent) nodeRes.setHeader("Content-Type", "application/json; charset=utf-8");
      nodeRes.end(JSON.stringify(data));
      return this;
    },
  };
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath.startsWith("/api/")) {
    loadEnvFile(".env.local");
    loadEnvFile(".env");
    const fnName = urlPath.slice(5).replace(/[^a-zA-Z0-9_-]/g, "");
    const fnFile = path.join(ROOT, "api", `${fnName}.js`);
    if (!fs.existsSync(fnFile)) {
      res.statusCode = 404;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ ok: false, error: "API route not found" }));
      return;
    }

    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", async () => {
      const rawBody = Buffer.concat(chunks).toString("utf8");
      try {
        req.body = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        req.body = {};
      }
      try {
        const mod = await import(`${pathToFileURL(fnFile).href}?t=${Date.now()}`);
        await mod.default(req, wrapRes(res));
      } catch (err) {
        console.error("[dev-server] API error:", err);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: false, error: err.message }));
        }
      }
    });
    return;
  }

  const relPath = urlPath === "/" ? "index.html" : urlPath === "/admin" ? "admin.html" : urlPath.replace(/^\/+/, "");
  let filePath = path.join(ROOT, relPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(ROOT, "404.html");
    res.statusCode = 404;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  const hasBlob = Boolean((process.env.BLOB_READ_WRITE_TOKEN || "").trim());
  console.log(`MobileX K&K dev server running at http://localhost:${PORT}`);
  console.log(`Admin Portal: http://localhost:${PORT}/admin`);
  console.log(`Vercel Blob configured: ${hasBlob ? "YES" : "NO (set BLOB_READ_WRITE_TOKEN in .env.local)"}`);
});
