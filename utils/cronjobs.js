// src/utils/cronjob.js
import cron from "node-cron";
import axios from "axios";

// === Helper: dummy API call ===
const fetchDummyData = async () => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
  return response.data;
};


// --- Example 1: every minute (runs at :00 of every minute)
const everyMinuteJob = cron.schedule(
 "0 * * * * *",
  async () => {
    try {
      console.log("🕐 Running dummy API cron...");
      const data = await fetchDummyData();

      if (data) {
        console.log("✅ Dummy API response received:- everyMinuteJob", data);
      } else {
        console.log("⚠️ No data returned from API");
      }
    } catch (err) {
      console.error("❌ Error calling dummy API:", err.message);
    }
  },
  { scheduled: true, timezone: "Asia/Kolkata" }
);

// --- Example 2: every 5 seconds (good for quick testing) 
// NOTE: don't leave this running in production
const every5SecJob = cron.schedule(
  "*/5 * * * * *", // every 5 seconds (node-cron supports seconds)
  async () => {
    try {
      console.log("🕐 Running dummy API cron...");
      const data = await fetchDummyData();

      if (data) {
        console.log("✅ Dummy API response received:- every5SecJob", data);
      } else {
        console.log("⚠️ No data returned from API");
      }
    } catch (err) {
      console.error("❌ Error calling dummy API:", err.message);
    }
  },
  { scheduled: false } // start manually so you can enable only during tests
);

// --- Example 3: daily at 08:00 AM Asia/Kolkata
const daily8amJob = cron.schedule(
  "0 0 8 * * *", // sec min hour day month weekday -> 08:00:00 every day
  async () => {
    try {
      console.log("🕐 Running dummy API cron...");
      const data = await fetchDummyData();

      if (data) {
        console.log("✅ Dummy API response received:- daily8amJob :", data);
      } else {
        console.log("⚠️ No data returned from API");
      }
    } catch (err) {
      console.error("❌ Error calling dummy API:", err.message);
    }
  },
  { scheduled: true, timezone: "Asia/Kolkata" }
);

// Example controls (start/stop)
export const startAllJobs = () => {
  everyMinuteJob.start();
  daily8amJob.start();
  // every5SecJob.start(); // don't enable unless testing
};

export const stopAllJobs = () => {
  everyMinuteJob.stop();
  daily8amJob.stop();
  every5SecJob.stop();
};

export const startTestJob = () => {
  every5SecJob.start();
};

export const stopTestJob = () => {
  every5SecJob.stop();
};

// Optionally auto-start production jobs right away:
startAllJobs();

// If you want to expose jobs for manual control (e.g., via admin route), export them:
export default {
  everyMinuteJob,
  every5SecJob,
  daily8amJob,
};