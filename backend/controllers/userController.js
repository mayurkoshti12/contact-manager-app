const userModel = require("../models/userModel");
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/************** Registration ****************/
//@desc Register user
//@route POST /api/register
//@access public
const registerController = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(400);
    throw new Error("All fields are required");
  }

  const userAvailable = await userModel.findOne({ email });
  if (userAvailable) {
    res.status(400);
    throw new Error("User already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hashedPassword,
  });

  if (user) {
    res.status(201).json({ _id: user.id, email: user.email });
  } else {
    res.status(400);
    throw new Error("User data is not valid");
  }

  res.json({ message: "Register user successfully" });
});

/************** Login ****************/
//@desc Login user
//@route POST /api/user
//@access public
const loginController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }
  const user = await userModel.findOne({ email });
  const matchPassword = await bcrypt.compare(password, user.password);

  if (user && matchPassword) {
    const accessToken = jwt.sign(
      {
        user: {
          username: user.username,
          email: user.email,
          id: user.id,
        },
      },
      process.env.ACCESS_SECRET_TOKEN,
      { expiresIn: "10m" }
    );
    res.status(200).json({ message: "Login Successfully", token: accessToken });
  } else {
    res.status(401);
    throw new Error("Email or password not valid");
  }
});

/************** Current User ****************/
//@desc Current user
//@route POST /api/current
//@access private
const currUserController = asyncHandler(async (req, res) => {
  console.log("I am in controller");
  res.json(req.user);
});

module.exports = { registerController, loginController, currUserController };
