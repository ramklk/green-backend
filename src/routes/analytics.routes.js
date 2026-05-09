const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/auth.middleware"
);

const {
  getDashboardSummary,
  getEmissionTrends,
  getGreenScoreAnalytics,
  getIndustryComparison,
  getSustainabilityInsights,
} = require(
  "../controllers/analytics.controller"
);

/*
========================
ANALYTICS ROUTES
========================
*/

router.get(
  "/dashboard",
  authMiddleware,
  getDashboardSummary
);

router.get(
  "/emission-trends",
  authMiddleware,
  getEmissionTrends
);

router.get(
  "/greenscore-trends",
  authMiddleware,
  getGreenScoreAnalytics
);

router.get(
  "/industry-comparison",
  authMiddleware,
  getIndustryComparison
);

router.get(
  "/insights",
  authMiddleware,
  getSustainabilityInsights
);

module.exports = router;