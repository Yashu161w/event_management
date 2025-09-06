const express = require("express")
const router = express.Router();
const auth = require('../middleware/auth');
// Employee Model
let bookingSchema = require("../models/Booking");
// CREATE Employee
router.post("/create-booking", auth, async (req, res, next) => {
  try {
    const result = await bookingSchema.create(req.body);
    res.status(201).json({
      data: result,
      message: "Data successfully added!",
      status: 201,
    });
  } catch (err) {
    console.error("Booking creation error:", err); // Log the error on the server
    res.status(400).json({
      message: "Failed to create booking.",
      error: err.message || "An unknown error occurred.", // Send the error message
      details: err // Optionally send full error object for debugging (remove in production)
    });
  }
});

router.get("/", async (req, res, next) => {
  const page_size = 5;
  const page = parseInt(req.query.page || "0");
  try {
    const totalRecords = await bookingSchema.countDocuments({});
    const result = await bookingSchema.find()
      .limit(page_size)
      .skip(page_size * page);

    res.json({
      data: result,
      total: Math.ceil(totalRecords / page_size),
      message: "All items successfully fetched.",
      status: 200,
    });
  } catch (err) {
    console.error("Fetch bookings error:", err);
    res.status(500).json({
      message: "Failed to fetch bookings.",
      error: err.message || "An unknown error occurred.",
      details: err
    });
  }
});

router.delete("/delete-booking/:id", auth, async (req, res, next) => {
  try {
    const result = await bookingSchema.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ msg: "Booking not found." });
    }
    res.status(200).json({ msg: "Data successfully deleted." });
  } catch (err) {
    return next(err);
  }
});

router.get("/get-booking/:id", async (req, res, next) => {
  try {
    const result = await bookingSchema.findById(req.params.id);
    if (!result) {
      return res.status(404).json({ msg: "Booking not found." });
    }
    res.json({
      data: result,
      message: "Data successfully fetched",
      status: 200,
    });
  } catch (err) {
    return next(err);
  }
});

router.put("/update-booking/:id", auth, async (req, res, next) => {
  try {
    const result = await bookingSchema.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json({
      data: result,
      message: "Data successfully updated",
    });
  } catch (err) {
    return next(err);
  }
});
module.exports = router;  