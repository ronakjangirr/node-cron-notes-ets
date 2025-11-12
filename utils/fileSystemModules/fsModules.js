import fs from "fs";
import path from "path";

export const readFileContent = (fileName) => { 

  // Example- 1  Manually giving the path 
  // fs.readFile(filePath, "utf8", (err, data) => {
  //   if (err) {
  //     console.error("Error reading file:", err);
  //     return;
  //   }
  //   console.log("File content:", data);
  // });


  // Example - 2 (Absolute Path) using Resole()- Dynamically giving the path using path module 
  // const filePath = path.resolve("data.txt"); // resolves to /home/ronak/Personal/DevTinder/server/data.txt
  // const content = fs.readFileSync(filePath, "utf8");
  // console.log(content);

  
   // Example - 3 Even Better (Dynamic and Flexible) 
  const filePath = path.join(process.cwd(), filename); // cwd() = project root where you run "npm start"
  const data = fs.readFileSync(filePath, "utf8");
  console.log("File content:", data);
};


export const writeFileContent = (filePath, content) => {
  fs.writeFile(filePath, content, "utf8", (err) => {        // UTF-8 is the most common text encoding, supporting all characters from almost every language
    if (err) {
      console.error("❌ Error writing to file:", err);
      return;
    }
    console.log("✅ File written successfully!");
  });
};


// Note- Before running the write file code just change the data or data.txt file. 