import express from "express";
import fs from "fs";

const router = express.Router();

// 1. Real Life Use Case- Read file in chunks - Reading/Writing Large Files - Instead of reading an entire 1GB file at once:

const readStream = fs.createReadStream("largeFile.txt", "utf8");
const writeStream = fs.createWriteStream("copy.txt");

readStream.on("data", (chunk) => {
  console.log("📦 Received chunk:", chunk.length);
  writeStream.write(chunk); // Write chunk to new file
});

readStream.on("end", () => {
  console.log("✅ Finished reading file");
});


// 2. Streaming Data over HTTP - For example, sending a video file to the browser:
// Benefit: Browser starts playing video before the entire file is downloaded.
router.get("/video", (req, res) => {
  const videoStream = fs.createReadStream("sample.mp4");
  res.writeHead(200, { "Content-Type": "video/mp4" });
  videoStream.pipe(res); // Stream video to client
});
