const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const bookingRoute = require("./routes/bookingroutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.use("/api/users", userRoutes);
app.use("/bookings", bookingRoute);

// PORT
const port = process.env.PORT || 5001;
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/book";

// Function to connect to DB and start the server
const startServer = async () => {
  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`Connected to Mongo! Database name: "${conn.connections[0].name}"`);

    app.listen(port, () => {
      console.log("Connected to port " + port);
    });
  } catch (error) {
    console.error("Error connecting to mongo", error);
    process.exit(1);
  }
};

// Start the server
startServer();