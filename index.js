// index.js

require("dotenv").config();

const express = require("express");

const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(express.json());

app.use("/", userRoutes);

app.listen(5000, () => {
  console.log("server running on port 5000");
});
