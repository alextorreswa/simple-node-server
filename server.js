import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

export const server = http.createServer((req, res) => {
  // Normalize URL (remove query string)
  const url = req.url.split("?")[0];

  if (req.method === "GET" && url === "/") {
    const filePath = path.join(__dirname, "home.html");

    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        return res.end("Server error: could not load home.html");
      }

      res.writeHead(200, { "Content-Type": "text/html" });
      return res.end(data);
    });

  } else if (req.method === "GET" && url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end("About page: This is a simple Node.js server.");

  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    return res.end("Not found");
  }
});

// Only start listening when running normally (not during tests)
if (process.env.NODE_ENV !== "test") {
  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}
