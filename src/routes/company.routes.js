const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/auth.middleware"
);

const {
  createCompanyProfile,
  getMyCompany,
  updateCompanyProfile,
  deleteCompanyProfile,
} = require(
  "../controllers/company.controller"
);

/*
========================
COMPANY ROUTES
========================
*/

/*
CREATE COMPANY PROFILE
*/

router.post(
  "/create",
  authMiddleware,
  createCompanyProfile
);

/*
GET MY COMPANY
*/

router.get(
  "/me",
  authMiddleware,
  getMyCompany
);

/*
UPDATE COMPANY
*/

router.put(
  "/update",
  authMiddleware,
  updateCompanyProfile
);

/*
DELETE COMPANY
*/

router.delete(
  "/delete",
  authMiddleware,
  deleteCompanyProfile
);

module.exports = router;