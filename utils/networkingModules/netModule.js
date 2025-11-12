import net from "net";

//TCP Server Side Code- (tcpServer.js)
const server = net.createServer((socket) => {
  console.log("✅ Client connected");

  // Receive data from client
  socket.on("data", (data) => {
    console.log("📩 Received from client:", data.toString());
    // Send response back
    socket.write(`Server received: ${data}`);
  });

  // Handle client disconnect
  socket.on("end", () => {
    console.log("❌ Client disconnected");
  });
});

server.listen(5000, () => {
  console.log("🌐 TCP Server listening on port 5000");
});




// TCP Client Side Code- (tcpClient.js)
// import net from "net";

// const client = net.createConnection({ port: 5000 }, () => {
//   console.log("✅ Connected to server");
//   client.write("Hello Server! This is TCP client.");
// });

// client.on("data", (data) => {
//   console.log("📩 Server says:", data.toString());
//   client.end(); // Close connection after receiving data
// });

// client.on("end", () => {
//   console.log("❌ Disconnected from server");
// });