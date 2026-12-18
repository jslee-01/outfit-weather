// 로컬 실행용 간단 서버: node server.js  →  http://localhost:8080
// (위치 서비스는 https 또는 localhost 에서만 동작해서 파일을 직접 여는 대신 이 서버로 열어주세요)
const http = require("http"), fs = require("fs"), path = require("path");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split("?")[0]);
  if (u === "/") u = "/index.html";
  const f = path.join(__dirname, path.normalize(u).replace(/^(\.\.[\/\\])+/, ""));
  if (!f.startsWith(__dirname)) { res.writeHead(403); return res.end(); }
  fs.readFile(f, (e, d) => {
    if (e) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
    res.end(d);
  });
}).listen(8080, () => console.log("👕 http://localhost:8080"));
