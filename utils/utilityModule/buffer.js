import { Buffer } from "node:buffer";
import fs from "fs";

// Create from string
const buf1 = Buffer.from("Hello World", "utf8");
console.log(buf1); // <Buffer 48 65 6c 6c 6f 20 57 6f 72 6c 64>

// Allocate fixed size buffer
const buf2 = Buffer.alloc(10);
console.log(buf2); // <Buffer 00 00 00 00 00 00 00 00 00 00>

// Create buffer with initial data
const buf3 = Buffer.from([1, 2, 3, 4]);
console.log(buf3); // <Buffer 01 02 03 04>



// 1. Usecase- Reading/Writing Binary Files- Buffers are used when working with files that aren’t plain text, e.g., images, PDFs, videos.
// Read image file
const imageBuffer = fs.readFileSync("image.png");
console.log(imageBuffer); // raw binary data

// Save a copy
fs.writeFileSync("image_copy.png", imageBuffer);

// Explaination of above code -
// imageBuffer is a Buffer object, which contains the raw binary data of your image.
// It does not literally print 0s and 1s. Instead, Node.js displays the buffer in hexadecimal format, like this:
// <Buffer 89 50 4e 47 0d 0a 1a 0a 00 00 00 0d 49 48 44 52 ... >
// Each pair of hex digits (e.g., 89, 50, 4e) represents one byte of data.
// Internally, these bytes are just 0s and 1s, but Node.js shows them as hex for readability.



// 2. Usecase- Encoding/Decoding Data- Buffers let you convert between formats like UTF-8, Base64, Hex, etc.
// Use case: Sending files over HTTP APIs in Base64 format.
const buf = Buffer.from("Hello World");
console.log(buf.toString("hex"));   // 48656c6c6f20576f726c64
console.log(buf.toString("base64")); // SGVsbG8gV29ybGQ=


// 3. Usecase- Network Data- TCP sockets send/receive raw binary data. Buffers let Node.js handle it efficiently:
  socket.on("data", (chunk) => {
    console.log("Received bytes:", chunk); // chunk is a Buffer
    console.log("As string:", chunk.toString("utf8"));
  });

// Explainantion of above-
// chunk is a Buffer — Node.js stores incoming TCP data in raw binary format.
// This means the data is essentially a sequence of bytes (0s and 1s) in memory.
// Node.js wraps it in a Buffer object so you can work with it easily.


// 1️⃣ TCP sends raw binary data
// Data over TCP is always bytes, basically 0s and 1s.
// Even if the client sends "Hello", it’s actually sent as bytes:

// H -> 72
// e -> 101
// l -> 108
// l -> 108
// o -> 111

// 2️⃣ Node.js receives the data
// Node.js does not automatically convert bytes into strings.
// What it does is wrap the bytes in a Buffer object:
// The <Buffer 48 65 6c 6c 6f> shows the hexadecimal representation of the bytes, not actual 0s and 1s.