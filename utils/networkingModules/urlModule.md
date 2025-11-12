What is the url module?
The Node.js url module provides utilities for parsing, formatting, and resolving URLs — basically, it helps you handle and extract parts of URLs like:
Protocol (https:)
Hostname (example.com)
Path (/users/profile)
Query parameters (?id=42&active=true)


✅ Summary
Use Case	                Example
Parse incoming API URLs	    new URL(req.url, base)
Extract query params	    url.searchParams.get("key")
Build new URLs safely	    url.searchParams.append()
Resolve relative paths	    new URL(relative, base)