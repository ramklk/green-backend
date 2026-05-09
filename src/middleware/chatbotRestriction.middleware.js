const allowedKeywords = [
  "carbon",
  "emission",
  "sustainability",
  "esg",
  "green",
  "renewable",
  "climate",
  "scope 1",
  "scope 2",
  "scope 3",
  "net zero",
  "financing",
  "environment",
  "ghg",
  "energy",
  "waste",
  "eco",
  "green loan",
  "green score",
];

const chatbotRestrictionMiddleware =
  (req, res, next) => {
    try {
      const { message } = req.body;

      if (!message) {
        return res.status(400).json({
          success: false,
          message: "Message is required",
        });
      }

      /*
      ========================
      CHECK RELEVANCE
      ========================
      */

      const lowerMessage =
        message.toLowerCase();

      const isRelevant =
        allowedKeywords.some((keyword) =>
          lowerMessage.includes(keyword)
        );

      /*
      ========================
      REJECT UNRELATED
      ========================
      */

      if (!isRelevant) {
        return res.status(403).json({
          success: false,
          message:
            "Sorry, I can only assist with sustainability, carbon emissions, ESG analytics, and green financing related topics.",
        });
      }

      next();
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  };

module.exports =
  chatbotRestrictionMiddleware;