//======================= HTTP MODULE =======================

What is the http Module?
The http module allows Node.js to create web servers and handle HTTP requests/responses or make HTTP requests to other services.
It’s the foundation for frameworks like Express.js — Express is built on top of Node’s http module.

💡 Real Use Case:
Used when your backend must communicate with another API, such as a payment gateway, microservice, or third-party data provider

✅ Summary of When to Use http:
Use Case	                Example
Create backend server	    REST API, mock API, or static content
Handle routes manually	    /, /about, /login, etc.
Communicate with APIs	    Call microservices or third-party APIs
Foundation for Express.js	Express uses http under the hood



//======================= HTTPS MODULE =======================
🧠 What is the https Module?
The https module allows Node.js to make secure HTTP (SSL/TLS) requests or create HTTPS servers.
It’s just like the http module, but encrypted — used for secure communication (e.g., APIs, login systems).

✅ Summary of When to Use https:
Use Case	                Example
Create secure web server	Host your HTTPS API
Call secure APIs	        GitHub, Stripe, OpenWeather
Enable SSL/TLS in Node.js	Protect sensitive data
Replace insecure HTTP	    Prevent MITM attacks



//======================= Difference b/w Http and Https ======================

🌍 Difference Between http and https Modules in Node.js
Feature	        HTTP Module	                                        HTTPS Module
Full Name	    HyperText Transfer Protocol	                        HyperText Transfer Protocol Secure

Encryption	    ❌ No encryption — data travels in plain text	    ✅ Encrypted using SSL/TLS

Security	    Vulnerable to interception, eavesdropping, 
                and man-in-the-middle attacks	                    Data is protected — prevents eavesdropping or tampering
Port Used	    80 (default)	                                    443 (default)

Certificate 	No	                                                Yes (requires SSL/TLS certificate and private key)
Required

Use Case	    Local development, internal servers, testing	    Production servers, sensitive data (login, payment, etc.)

Example	        import http from "http";	                        import https from "https";