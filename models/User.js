import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    age: { type: String, required: true },
    password: { type: String, required: true },
    emailId: { type: String, required: true, unique: true },
    gender: { type: String, required: true },
  },
  { timestamps: true } // adds createdAt & updatedAt
);

const User = mongoose.model("User", userSchema);

export default User;