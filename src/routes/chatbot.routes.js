const express = require("express");

const router = express.Router();

const {
  chatWithBot,
} = require(
  "../controllers/chatbot.controller"
);

const authMiddleware = require(
  "../middleware/auth.middleware"
);

const chatbotRestrictionMiddleware =
  require(
    "../middleware/chatbotRestriction.middleware"
  );

/*
========================
CHATBOT ROUTES
========================
*/

router.post(
  "/chat",
  authMiddleware,
  chatbotRestrictionMiddleware,
  chatWithBot
);

module.exports = router;