/*
Create a Mongoose schema for users with:

name (String)

email (String, unique)

password (hashed)

role (enum: user, agent, admin)

timestamps enabled
*/

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
      // password will be hashed before saving
    },
    role: {
      type: String,
      enum: ["user", "agent", "admin"],
      default: "user"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
