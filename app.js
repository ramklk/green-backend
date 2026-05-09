const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const connectDB = require("./src/config/db");

dotenv.config();

connectDB();

const app = express();

/*
========================
MIDDLEWARE
========================
*/

app.use(cors());

app.use(express.json());

app.use(cookieParser());

/*
========================
ROUTES
========================
*/

app.use("/api/auth", require("./src/routes/auth.routes"));

app.use(
  "/api/company",
  require("./src/routes/company.routes")
);


app.use("/api/banks", require("./src/routes/bank.routes"));


app.use("/api/loans", require("./src/routes/loan.routes"));


app.use(
  "/api/chatbot",
  require("./src/routes/chatbot.routes")
);

app.use(
  "/api/analytics",
  require("./src/routes/analytics.routes")
);

app.use(
  "/api/chat",
  require("./src/routes/chat.routes")
);

/*
========================
TEST ROUTE
========================
*/

app.get("/", (req, res) => {
  res.send("GreenScore Backend Running");
});

module.exports = app;