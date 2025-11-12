import path from "path";

// path.join() — Combine paths safely
const joinFilePath = path.join("data", "users", "user.json");
console.log(filePath); // Linux → "data/users/user.json" | Windows → "data\users\user.json"

// path.resolve() — Create an absolute path, Often used to build full file paths relative to your current script, Used in servers to load static files, logs, or database files.
const resolveFullPath = path.resolve("data", "users.json");
console.log(fullPath);
// Example output: /home/ronak/Personal/DevTinder/server/data/users.json

// path.basename(), path.dirname(), path.extname() Used to extract parts of a file path.
const filePath = "/home/ronak/Personal/DevTinder/server/data/users.json";

console.log(path.basename(filePath)); // "users.json"
console.log(path.dirname(filePath));  // "/home/ronak/Personal/DevTinder/server/data"
console.log(path.extname(filePath));  // ".json"