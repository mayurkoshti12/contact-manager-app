const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Please add contact name"],
    },
    email: {
      type: String,
      required: [true, "Please add email address"],
      unique: [true, "Email Address is already taken"],
    },
    password: {
      type: String,
      required: [true, "Please add contact phone"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("userModel", userSchema);
