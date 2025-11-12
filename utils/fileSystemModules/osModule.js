import os from "os";

console.log("OS Type:", os.type());       // Linux / Darwin (macOS) / Windows_NT
console.log("Platform:", os.platform());  // linux / win32 / darwin
console.log("Architecture:", os.arch());  // x64 / arm64
console.log("Hostname:", os.hostname());
console.log("Uptime (seconds):", os.uptime());


// Use case: When starting a Node server, log the system info for debugging or monitoring:
console.log(`[Server Info] ${os.type()} ${os.arch()} running for ${Math.round(os.uptime()/60)} mins`);

// Getting Memory and CPU Usage (for performance monitoring)
console.log("Total Memory:", os.totalmem() / 1024 / 1024, "MB");
console.log("Free Memory:", os.freemem() / 1024 / 1024, "MB");
console.log("CPU Info:", os.cpus().length, "cores");


// Getting Current User Info
console.log(os.userInfo());

// Example output:
// {
//   uid: 1000,
//   gid: 1000,
//   username: 'ronak',
//   homedir: '/home/ronak',
//   shell: '/bin/bash'
// }


// Example-
// You can use this inside a health-check API (/health) to monitor memory usage.
// Used by monitoring tools (like PM2 or custom dashboards).

// app.get("/health", (req, res) => {
//   res.json({
//     uptime: os.uptime(),
//     totalMemMB: Math.round(os.totalmem() / 1024 / 1024),
//     freeMemMB: Math.round(os.freemem() / 1024 / 1024),
//     cpuCores: os.cpus().length
//   });
// });