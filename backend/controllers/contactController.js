const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");
//@desc Get all contact
//@route GET /api/contact
//@access private
const getAllContact = asyncHandler(async (req, res) => {
  const allContacts = await Contact.find({ user_id: req.user.id });
  res.status(200).json({
    message: "All records are fetched successfully",
    recordCount: allContacts.length,
    data: allContacts,
  });
});

//@desc Get contact
//@route GET /api/contact/:id
//@access private
const getContact = asyncHandler(async (req, res) => {
  const contactId = await Contact.findById(req.params.id);

  if (!contactId) {
    res.status(404);
    throw new Error("Contact not found");
  }

  res.status(200).json({ message: "Successfully feteched", data: contactId });
});

//@desc Create contact
//@route POST /api/contact
//@access private
const createContact = asyncHandler(async (req, res) => {
  console.log("Request Body:", req.body);

  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("All fields are required");
  }

  const creatContact = await Contact.create({
    name,
    email,
    phone,
    user_id: req.user.id,
  });

  res.status(201).json(creatContact);
});

//@desc Update contact
//@route PUT /api/contact/:id
//@access private
const updateContact = asyncHandler(async (req, res) => {
  const contactId = await Contact.findById(req.params.id);

  if (!contactId) {
    res.status(404);
    throw new Error("Contact not found");
  }

  if (contactId.user_id.toString() !== req.user.id) {
    res.status(403);
    throw new Error("User does not allow to update");
  }
  const updatedContact = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.status(200).json({
    message: "Updated successfully",
    updatedContact,
  });
});

//@desc Delete contact
//@route DELETE /api/contact/:id
//@access private
const deleteContact = asyncHandler(async (req, res) => {
  const contactId = await Contact.findById(req.params.id);

  if (!contactId) {
    res.status(404);
    throw new Error("Contact not found");
  }

  if (contactId.user_id.toString() !== req.user.id) {
    res.status(403);
    throw new Error("User does not allow to update");
  }
  await Contact.deleteOne({ _id: req.params.id });

  res.status(200).json({ message: `Delete contact ${req.params.id}` });
});

module.exports = {
  getAllContact,
  getContact,
  createContact,
  updateContact,
  deleteContact,
};
