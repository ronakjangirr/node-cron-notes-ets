import http from "http";
import { URL } from "url"; // modern built-in URL class

// 1. Real Use case- Parsing Request URLs in an HTTP Server
// Let’s say you’re building a backend API that receives URLs like:
// http://localhost:8080/user?id=123&active=true

// You can use the url module to extract those query params and route paths easily 👇

const server = http.createServer((req, res) => {
  // Create a full URL object (needs base URL for relative paths)
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);

  // Get the pathname (route)
  const path = parsedUrl.pathname;

  // Get query parameters
  const userId = parsedUrl.searchParams.get("id");
  const isActive = parsedUrl.searchParams.get("active");

  if (path === "/user" && userId) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "User info fetched successfully ✅",
        userId,
        active: isActive,
      })
    );
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found 😢");
  }
});

// 🧠 Explanation Above code:
// Part	Purpose
// new URL(req.url, base)	Creates a URL object using the request URL
// parsedUrl.pathname	Returns the path (e.g. /user)
// parsedUrl.searchParams.get("id")	Extracts query params easily
// parsedUrl.searchParams	Provides a Map-like interface for all query params

// 💡 Real-World Use Case:
// Used in REST APIs, Express middlewares, or microservices to extract dynamic parameters or query strings.



// 2. Real Use Case — Building or Formatting URLs - You often need to build URLs dynamically (for example, when calling external APIs).
const apiUrl = new URL("https://api.github.com/users");
apiUrl.searchParams.append("per_page", "10");
apiUrl.searchParams.append("since", "100");

console.log(apiUrl.toString());

// Output:
// https://api.github.com/users?per_page=10&since=100



server.listen(8080, () => {
  console.log("🚀 Server running at http://localhost:8080/");
});
