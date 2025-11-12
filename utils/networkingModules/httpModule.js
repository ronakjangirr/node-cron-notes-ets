import http from "http";

// 1. Usecase- Create a backend HTTP server that serves routes and responses.
const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to our Node.js HTTP Server 🚀");
  } else if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "About Page", author: "Ronak Jangir" }));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found 😢");
  }
});

// 🔍 Above Explanation:
// http.createServer() creates the server.
// You check req.url and req.method to handle routes manually.
// res.writeHead() sets the response headers and status.
// res.end() sends the response back to the client.

// 2. Usecase- Making an HTTP Request (Client)- You can also use http to make outgoing API requests (e.g., to fetch data from another microservice or public API)
const options = {
  hostname: "jsonplaceholder.typicode.com",
  path: "/posts/1",
  method: "GET",
};

const clientReq = http.request(options, (clientRes) => {
  let data = "";

  clientRes.on("data", (chunk) => {
    data += chunk;
  });

  clientRes.on("end", () => {
    console.log("✅ Received Data:");
    console.log(JSON.parse(data));
  });
});

clientReq.on("error", (err) => {
  console.error("❌ Error:", err);
});

clientReq.end();



// Start the server
server.listen(8080, () => {
  console.log("✅ Server running at http://localhost:8080/");
});