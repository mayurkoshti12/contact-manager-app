const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const validateToken = asyncHandler(async (req, res, next) => {
  let token;
  const authHeader = req.headers["authorization"];

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.ACCESS_SECRET_TOKEN, (err, decoded) => {
      if (err) {
        console.log("JWT verify error:", err.message);
        res.status(401);
        return es.status(401).json({ message: "User is not authorized" });
      }
      req.user = decoded.user;
      next();
    });
  } else {
    res.status(401).json({ message: "Authorization token missing or invalid" });
  }
});

module.exports = validateToken;
