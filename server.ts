import http from "http";
import fs from "fs";
import path from "path";

const PORT = 3000;
const HOST = "localhost";
const SRC_DIR = path.resolve("./src");

const MIME: Record<string, string> = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".html": "text/html",
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "", `http://${req.headers.host}`);
  console.log("src diiiiir", SRC_DIR);
  console.log("urll pathnameeee", url.pathname);

  if (url.pathname === "/") {
    fs.readFile(path.join(SRC_DIR, "index.html"), (err, data) => {
      if (err) {
        res.statusCode = 404;
        res.end("File not found.");
        return;
      }

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.statusCode = 200;
      res.end(data);
    });
    return;
  }

  const ext = path.extname(url.pathname);
  if (ext in MIME) {
    const filePath = path.resolve(SRC_DIR, url.pathname.slice(1));
    if (!filePath.startsWith(SRC_DIR)) {
      res.statusCode = 403;
      res.end("Forbidden.");
      return;
    }

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.statusCode = 404;
        res.end("File not found.");
        return;
      }

      res.setHeader("Content-Type", MIME[ext]);
      res.statusCode = 200;
      res.end(data);
    });
    return;
  }

  res.statusCode = 404;
  res.end("Page not found.");
});

server.listen(PORT, HOST, () => {
  console.log(`🚀 Сервер запущено на http://${HOST}:${PORT}`);
});
