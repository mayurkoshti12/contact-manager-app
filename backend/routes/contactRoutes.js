const express = require("express");
const router = express.Router();
const {
  getAllContact,
  getContact,
  createContact,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");
const validateToken = require("../middleware/validateTokenHandler");

// router.get("/", (req, res) => {
//   res.status(200).send({ message: "Get all contact" });
// });

router.use(validateToken);
router.route("/").get(getAllContact).post(createContact);
router.route("/:id").get(getContact).put(updateContact).delete(deleteContact);

module.exports = router;
