// 1. Usecase: setTimeout() — Delayed actions- 🧠 Use Case: Send a confirmation email 5 seconds after user signup.

console.log("User signed up!");

setTimeout(() => {
  console.log("📧 Sending confirmation email...");
}, 5000);

console.log("Continuing other work...");

// Output-
// User signed up!
// Continuing other work...
// 📧 Sending confirmation email...


// 2. Usecase: setInterval() — Repeated actions- 🧠 Use Case: Show live server health check every 3 seconds.

let count = 0;

const interval = setInterval(() => {
  count++;
  console.log(`💓 Server heartbeat ${count}`);

  if (count === 5) {
    clearInterval(interval);
    console.log("🛑 Stopped heartbeat check.");
  }
}, 3000);


// ➡️ Runs every 3 seconds until manually stopped.


// 3. Usecase- setImmediate() — Run after I/O- 🧠 Use Case: Run code immediately after current operations finish (useful for large computations).

console.log("Start");

setImmediate(() => {
  console.log("This runs immediately after current I/O events");
});

console.log("End");


// Output:
// Start
// End
// This runs immediately after current I/O events


// 4. Usecase: process.nextTick() — Run before next event loop- 🧠 Use Case: Prioritize a function to run before the event loop continues.

console.log("Start");

process.nextTick(() => {
  console.log("This runs before next event loop tick");
});

console.log("End");

// Output:
// Start
// End
// This runs before next event loop tick


// 5. Usecase: Real-Life Example: Retry mechanism- 🧠 Use Case: Retry connecting to a database if the first attempt fails.

function connectToDB(retries = 3) {
  console.log("Attempting to connect to DB...");

  const success = Math.random() > 0.7; // simulate random success

  if (!success && retries > 0) {
    console.log("❌ Failed. Retrying in 2 seconds...");
    setTimeout(() => connectToDB(retries - 1), 2000);
  } else if (success) {
    console.log("✅ Connected to DB!");
  } else {
    console.log("💀 All retries failed.");
  }
}

connectToDB();

// ✅ Real-world scenario: automatic retry logic in a server or API.