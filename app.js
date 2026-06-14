const express = require("express");
const cors = require("cors");

const documentRoutes = require("./routes/documentRoutes");
const matchRoutes = require("./routes/matchRoutes");
const errorHandler =
require(
"./middleware/errorMiddleware"
);
const app = express();

// Middleware
app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true
  })
);

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Three Way Match Engine Running"
  });
});

// Routes
app.use("/documents", documentRoutes);

app.use("/match", matchRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(
    err.status || 500
  ).json({
    success: false,
    message:
      err.message ||
      "Internal Server Error"
  });
});
app.use(
errorHandler
);

module.exports = app;