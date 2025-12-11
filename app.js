const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
require("dotenv").config();

require("./src/model");

const app = express();
app.use(cors());

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const bookSetRoutes = require("./src/routes/bookSetRoutes");
app.use("/api", bookSetRoutes.router);

app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection established successfully");

    await sequelize.sync({ alter: true });
    console.log("All models were synchronized successfully.");

    const PORT = process.env.PORT || 4005;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to connect to the database or start server:", error);
  }
})();
