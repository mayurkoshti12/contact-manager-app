const express = require("express");
const {
  registerController,
  loginController,
  currUserController,
} = require("../controllers/userController");
const validateToken = require("../middleware/validateTokenHandler");
const router = express.Router();

// Login - Register - Current User
router.route("/register").post(registerController);
router.route("/login").post(loginController);
router.get("/current", validateToken, currUserController);

module.exports = router;
