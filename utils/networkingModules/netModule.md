What is net module?
The net module in Node.js is a core module that allows you to create TCP or IPC (Inter-Process Communication) servers and clients. It’s lower-level than HTTP—meaning you can directly handle raw TCP connections instead of HTTP requests. It’s very useful for real-time data, chat servers, custom protocols, or communication between microservices.


Key Features of net Module-
Create TCP servers and clients.
Handle data as streams (Buffer objects).
Works with raw sockets, not HTTP.
Can be used for chat apps, logging servers, multiplayer games, or messaging systems.


✅ Use Case in Real Life
You have a chat app: Express serves the front-end, TCP server handles live messaging between users.
IoT devices: Devices connect to a TCP server to send sensor data, and Express exposes APIs to view data.
Game servers: TCP handles fast game state updates; Express handles login, stats, and leaderboards.