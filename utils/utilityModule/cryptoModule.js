import crypto from "crypto";

// 1. Usecase- Hashing passwords (e.g., for login systems)- 🧠 Use Case: You never store plain-text passwords — you store their hash.
const password = "MySecurePass123";

const hash = crypto.createHash("sha256").update(password).digest("hex");

console.log("🔑 Hashed Password:", hash);
// ✅ You store hash in your database instead of the plain password.
// ✅ When the user logs in, hash their input and compare hashes.


// 2. Usecase- Generating secure random tokens (e.g., password reset links)
const token = crypto.randomBytes(32).toString("hex");

console.log("🔐 Reset Token:", token);

// 💡 Use in:
// Password reset URLs
// Session tokens
// API keys


// 3. Usecase- Encrypting and decrypting data (e.g., credit card info)- 🧠 Use Case: Store sensitive data in an encrypted form in your DB.
const algorithm = "aes-256-cbc";
const key = crypto.randomBytes(32); // 32 bytes = 256 bits
const iv = crypto.randomBytes(16);  // initialization vector

const data = "My Secret Message";

// Encrypt
const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update(data, "utf8", "hex");
encrypted += cipher.final("hex");
console.log("🔒 Encrypted:", encrypted);

// Decrypt
const decipher = crypto.createDecipheriv(algorithm, key, iv);
let decrypted = decipher.update(encrypted, "hex", "utf8");
decrypted += decipher.final("utf8");
console.log("🔓 Decrypted:", decrypted);

// ✅ Used in:
// Secure communication
// Encrypting files or sensitive info
// Protecting stored payment data


// 4. Usecase- Creating HMAC for API Authentication- 🧠 Use Case: Verify that API data hasn’t been tampered with using a shared secret key.
const secret = "mySecretKey";
const myData = "user_id=12345";

const hmac = crypto.createHmac("sha256", secret).update(myData).digest("hex");
console.log("📦 API Signature:", hmac);

// ✅ Used in:
// Payment gateways (Razorpay, Stripe)
// JWT signature generation
// Secure API communication


// 5. Generating public/private key pairs (e.g., for digital signatures) - 🧠 Use Case: Sign and verify data authenticity (used in JWT, SSL, etc.)

const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
});

// Sign data
const dataOne = "Important Message";
const sign = crypto.createSign("SHA256");
sign.update(dataOne);
sign.end();
const signature = sign.sign(privateKey, "hex");
console.log("✍️ Signature:", signature);

// Verify signature
const verify = crypto.createVerify("SHA256");
verify.update(dataOne);
verify.end();
const isValid = verify.verify(publicKey, signature, "hex");
console.log("✅ Verified:", isValid);

// ✅ Used in:
// Digital signatures
// SSL certificates
// Secure communication systems