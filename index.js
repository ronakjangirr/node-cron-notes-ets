import express from "express";
import cors from "cors";
// import routes from "./routes.js";
// import connectDB from "./config/db.js";
// import "./utils/cronjobs.js"; // just import it to start cron automatically
// import cronJobs, { startTestJob } from "./utils/cronjob.js";
import { readFileContent, writeFileContent } from "./utils/fileSystemModules/fsModules.js";
import { processModuleDetails, processModuleDetailsTwo } from "./utils/fileSystemModules/processModule.js";
import { limiter } from "./utils/rateLimit.js";
import { upload } from "./utils/multerFileUpload.js"; // ✅ Import multer config
import { add } from "./utils/debugFile.js";

import { config } from "dotenv";
config()

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Use the routes from routes.js
// app.use("/", routes);

// ✅ Apply rate limiter globally
app.use(limiter); 

// Test route
app.get("/", (req, res) => {
  res.send("Server & MongoDB running 🚀");
});


// ========= Multer File Upload =============
// Example- 1. File upload route - You can only upload 1 image at a time by below code 
app.post("/upload", upload.single("myFile"), (req, res) => {
  try{
if (!req.file) {
    return res.status(400).json({ message: "No file uploaded!" });
  }

  console.log("✅ File saved at:", req.file.path);
  res.json({
    message: "File uploaded successfully 🎉",
    filePath: req.file.path,
  });
  }catch(err){
    res.status(400).send(error.message);
  }
});

// Example- 2. File upload route - For multiple upload images at a time upto (max 5)
// app.post("/upload", upload.array("myFile", 5), (req, res) => {
//   if (!req.files || req.files.length === 0) {
//     return res.status(400).json({ message: "No files uploaded!" });
//   }

//   const paths = req.files.map(file => file.path);
//   console.log("✅ Files saved at:", paths);

//   res.json({
//     message: "Files uploaded successfully 🎉",
//     filePaths: paths,
//   });
// });




// ======== FS Module To read the file ===========
// Example - 1 Manually giving the path
// readFileContent("./data.txt");

// Example - 2 Dynamically giving the path using path module
// readFileContent();

// Example - 3 Even Better (Dynamic and Flexible) using path module
// readFileContent("data.txt");


// Write to file (creates or overwrites)
// writeFileContent("./data.txt", "Hello from Node.js!");

// ======== FS Module To read the file ===========

// ======== Process Module ================

// processModuleDetails();
// processModuleDetailsTwo();

// ======== Process Module ================


// ===== To start the cron job code ==== 
// app.get("/start-test", (req, res) => {
//   startTestJob();
//   res.send("✅ Started test cron job (every 5 seconds)");
// });

// app.get("/stop-test", (req, res) => {
//   cronJobs.every5SecJob.stop();
//   res.send("🛑 Stopped test cron job");
// });
// ===== To start the cron job code ====


// ====================================

app.get("/debug", async (req, res) => {
  try {
    console.log("Fetching user data...");

    // Fetch dummy data asynchronously
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

    if (!response.ok) {
      // Handle non-200 responses
      throw new Error(`API returned status ${response.status}`);
    }

    debugger; // ⛔ breakpoint - inspect 'response' object here

    const data = await response.json();

    debugger; // ⛔ breakpoint - inspect 'data' before sending

    console.log("User data fetched successfully:", data);

    // Send the data as JSON response
    res.status(200).json({
      success: true,
      user: data,
    });
  } catch (error) {
    console.error("Error fetching user data:", error.message);

    // Send error response
    res.status(500).json({
      success: false,
      message: "Failed to fetch user data",
      error: error.message,
    });
  }
});

// ====================================


// Connect DB, then start server
const PORT = process.env.PORT || 8080;

const startServer = async () => {
  try {
    // await connectDB(); // wait until DB connects
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err.message);
    process.exit(1);
  }
};

startServer();
