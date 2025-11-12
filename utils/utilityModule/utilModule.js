import fs from "fs";
import { promisify } from "util";


// With callback- (traditional callback version)
// function readMyFile() {
//   fs.readFile("example.txt", "utf8", (err, data) => {
//     if (err) {
//       console.error("Error reading file:", err);
//       return;
//     }
//     console.log("File content:", data);
//   });
// }

// With Promisify-
const readFileAsync = promisify(fs.readFile);

async function readMyFile() {
  try {
    const data = await readFileAsync("example.txt", "utf8");
    console.log("File content:", data);
  } catch (err) {
    console.error("Error reading file:", err);
  }
}

readMyFile();

// ✅ In short:
// Without promisify, you use callbacks.
// With promisify, you can use async/await, which is cleaner and easier to maintain.
// ✅ Use case: Makes callback-based APIs work seamlessly with async/await.



// 3. Usecase-
// ✅ Use case: Useful for logging nested objects in a readable way.
const user = {
  name: "Alice",
  age: 25,
  friends: ["Bob", "Charlie"],
  address: { city: "NY", zip: 10001 },
};

console.log(inspect(user, { depth: null, colors: true }));

// Explatation-
// inspect() comes from the Node.js util module.
// It’s used to print complex objects in a human-readable format.
// { depth: null } → means “show all nested levels.”
// { colors: true } → adds ANSI color codes so output looks colorful in the terminal.

// Keys (like name, age, friends, address) will appear in cyan.
// String values ('Alice', 'Bob', 'Charlie', 'NY') will appear in yellow.
// Numbers (25, 10001) will appear in magenta.




// 4. util.format() → Format strings like printf
// ✅ Use case: Dynamic string formatting without template literals.
import { format } from "util";

const name = "Alice";
const age = 25;

const message = format("Hello %s, you are %d years old!", name, age);
console.log(message);



