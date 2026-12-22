import http from "node:http";

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200);
    res.end(
      JSON.stringify({
        message: "Welcome to TaskFlow API!",
        status: "running",
      }),
    );
  } else if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200);
    res.end(
      JSON.stringify({
        status: "ok",
      }),
    );
  } else {
    res.writeHead(404);
    res.end(
      JSON.stringify({
        error: "Not Found",
        message: "The requested route does not exist.",
      }),
    );
  }
});

server.listen(PORT, () => {
  console.log(`TaskFlow API is running at http://localhost:${PORT}`);
});
