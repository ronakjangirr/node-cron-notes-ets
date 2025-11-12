1️⃣ What is a Stream in Node.js?
A stream is an abstract interface for working with streaming data. Instead of loading an entire file or dataset into memory, Node.js lets you process data in chunks, which is memory-efficient and faster.

Think of it as reading or writing data piece by piece.
Streams are EventEmitters, so you can listen to events like data, end, or error.


4 Types of Streams
Type	        Description
Readable	    You can read data from it. e.g., fs.createReadStream()
Writable	    You can write data to it. e.g., fs.createWriteStream()
Duplex	        Both readable & writable. e.g., TCP sockets
Transform	    Can modify data while reading/writing. e.g., gzip compression


3️⃣ Summary
Streams = handling data piece by piece instead of all at once.

Real-life use cases:
Reading/writing large files
Streaming videos/audio
Real-time chat servers
Compressing/encrypting data
Log processing
API responses for big datasets

💡 Analogy:
Normal read/write: Fill your bucket with the whole ocean at once → memory overload.
Stream: Pour water cup by cup → efficient and smooth.