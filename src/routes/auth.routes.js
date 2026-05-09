const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getProfile,
  logoutUser,
} = require("../controllers/auth.controller");

const authMiddleware = require("../middleware/auth.middleware");

const {
  validateRegister,
} = require("../validators/auth.validator");

/*
========================
AUTH ROUTES
========================
*/

router.post(
  "/register",
  validateRegister,
  registerUser
);

router.post("/login", loginUser);

router.get(
  "/profile",
  authMiddleware,
  getProfile
);

router.post(
  "/logout",
  authMiddleware,
  logoutUser
);

module.exports = router;