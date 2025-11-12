import https from "https";
import fs from "fs";
import path from "path";

// 1. Real Use Case: Creating an HTTPS Server- When you want your Node.js backend to serve secure content using HTTPS (for example, your production API), you use this module.

const serverOptions = {
  key: fs.readFileSync(path.join("certificates", "server.key")),
  cert: fs.readFileSync(path.join("certificates", "server.cert")),
};

https
  .createServer(serverOptions, (req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to a secure HTTPS server 🚀");
  })
  .listen(8443, () => {
    console.log("✅ HTTPS Server running on https://localhost:8443");
  });

// Explanation:
// fs.readFileSync() reads your SSL key and certificate files.
// The server listens on port 8443 (you can use 443 for production).
// The communication is encrypted (HTTPS).  





// 2. Real Use Case: Making a Secure API Request- You can also use https to make requests to external APIs (like calling a payment gateway or weather API).

const requestOptions = {
  hostname: "api.github.com",
  path: "/users/ronakjangir",
  method: "GET",
  headers: {
    "User-Agent": "node.js", // GitHub API requires this header
  },
};

const req = https.request(requestOptions, (res) => {
  let data = "";

  res.on("data", (chunk) => {
    data += chunk;
  });

  res.on("end", () => {
    console.log("✅ GitHub User Data:");
    console.log(JSON.parse(data));
  });
});

req.on("error", (error) => {
  console.error("❌ Error:", error);
});

req.end();


// Explanation:
// Makes a secure GET request to the GitHub API.
// Collects data in chunks and prints the result.
// Errors are handled using req.on("error").

// 💡 Use Case:
// Used in backend services that need to communicate with other secure APIs (like payments, weather, or data aggregation).