import multer from "multer";
import path from "path";


// 1. Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Folder to save files
  },
  filename: function (req, file, cb) {
    // Rename file with current timestamp + original extension
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// 2. Restrict File Type- Use fileFilter to allow only .jpg and .png files:
const fileFilter = (req, file, cb) => {
  // Allowed extensions
  const allowedTypes = /jpeg|jpg|png/;

  // Check file extension
  const ext = allowedTypes.test(file.originalname.toLowerCase());
  // Check mime type
  const mime = file.mimetype === "image/jpeg" || file.mimetype === "image/png";

  if (ext && mime) {
    cb(null, true); // Accept file
  } else {
    cb(new Error("Only .jpg, .jpeg, and .png files are allowed!"), false);
  }
};

// ✅ Create multer instance
export const upload = multer({ 
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // For restricting the file size upload not more than 2MB
  fileFilter: fileFilter,
 });



//  ✅ Summary
// fileFilter → Restrict file types (jpg, png, etc.).
// limits.fileSize → Restrict maximum file size in bytes.
// Combine both to validate uploads before saving them.