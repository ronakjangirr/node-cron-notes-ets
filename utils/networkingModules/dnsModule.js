import dns from "dns";

// 1. Real Life UseCase- dns.lookup() is a method that resolves a hostname (domain) into an IP address.
// DNS (Domain Name System) translates domain names like example.com into IP addresses like 93.184.216.34.

// Parameters:
// "example.com" → The hostname to look up.
// callback(err, address, family) → A function that runs when the lookup finishes.
dns.lookup("example.com", (err, address, family) => {
  if (err) throw err;
  console.log(`IP Address: ${address} | IPv${family}`);
});

// Output:
// IP Address: 93.184.216.34 | IPv4


// Example 2: Reverse DNS Lookup
dns.reverse("8.8.8.8", (err, hostnames) => {
  if (err) throw err;
  console.log(`Hostnames for 8.8.8.8: ${hostnames}`);
});