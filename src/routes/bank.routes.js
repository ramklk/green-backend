const express = require("express");

const router = express.Router();

const {
  getAllBanks,
  getSingleBank,
} = require(
  "../controllers/bank.controller"
);

/*
========================
BANK ROUTES
========================
*/

router.get("/", getAllBanks);

router.get("/:id", getSingleBank);

module.exports = router;