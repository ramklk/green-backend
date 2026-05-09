const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/auth.middleware"
);

const {
  getChatHistory,
  deleteChatHistory,
} = require(
  "../controllers/chat.controller"
);

/*
========================
CHAT ROUTES
========================
*/

router.get(
  "/history",
  authMiddleware,
  getChatHistory
);

router.delete(
  "/history",
  authMiddleware,
  deleteChatHistory
);

module.exports = router;