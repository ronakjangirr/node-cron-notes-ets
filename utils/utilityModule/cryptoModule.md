What is the crypto module in Node.js?
The crypto module provides built-in cryptographic functionality — like hashing, encryption, and decryption — to help you secure data.
✅ It is part of Node.js core — no need to install any external package.


🧩 Why use crypto?

In real-world applications, you often need to:
Hash passwords before storing them
Generate secure tokens or unique IDs
Encrypt sensitive data (like credit card info)
Verify file integrity
Sign and verify digital signatures
The crypto module handles all of these securely and efficiently.


🏦 Real-World Examples
Use Case	        Real Example
Password hashing	Authentication systems (e.g., login/signup)
Token generation	Email verification, password reset
Encryption	        Payment details, sensitive config data
HMAC	            API request validation
Key pairs	        HTTPS, JWT signing, SSH keys


🧠 Summary
Function	                Purpose

createHash()	            Hash passwords or files

randomBytes()	            Generate secure tokens

createCipheriv()        	Encrypt & decrypt data
/ createDecipheriv()

createHmac()	            Secure data with secret keys

generateKeyPairSync()	    Digital signatures / SSL



💬 Analogy:
Think of crypto as your digital vault — it locks (encrypts), seals (signs), and verifies (hashes) your information so nobody else can tamper with it. 🏰
