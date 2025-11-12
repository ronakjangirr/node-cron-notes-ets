

export const processModuleDetails =()=> {
// 1. Accessing the environment variables
console.log(process.env.NODE_ENV); // e.g. 'development' or 'production'
console.log(process.env.PORT); // e.g. 3000

// 3. Current Working Directory- Returns the folder where the Node process was started.
console.log("Current dir:", process.cwd());

// 4. Process Info- You can get details about the current Node process.
console.log("PID:", process.pid); // process ID
console.log("Platform:", process.platform); // linux / win32 / darwin
console.log("Node version:", process.version);

// 6. Memory and Performance- Monitor how much memory or CPU your process is using.
console.log("Memory Usage: ",process.memoryUsage());

}



export const processModuleDetailsTwo =()=> {

// 2. end your Node.js app manually, Stop the app if something critical is missing.
if (!process.env.DB_URL) {
  console.error("Missing database URL!");
  process.exit(1); // exit with error code 1
}

// 6. Handling Errors or Exit Events- You can capture app crashes and handle cleanup before exiting.
process.on("uncaughtException", (err) => {
  console.error("Uncaught error:", err);
  process.exit(1);
});

// 5. Handling Errors or Exit Events- You can capture app crashes and handle cleanup before exiting.
process.on("exit", (code) => {
  console.log(`Process exiting with code: ${code}`);
});

}