const express = require("express");

const router = express.Router();

const {
  getAllLoans,
  getLoansByBank,
  compareInterestRates,
  recommendLoans,
} = require(
  "../controllers/loan.controller"
);

const authMiddleware = require(
  "../middleware/auth.middleware"
);

/*
========================
LOAN ROUTES
========================
*/

router.get("/", getAllLoans);

router.get(
  "/compare",
  compareInterestRates
);

router.get(
  "/bank/:bankName",
  getLoansByBank
);

router.get(
  "/recommend",
  authMiddleware,
  recommendLoans
);

module.exports = router;