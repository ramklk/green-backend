const client = require("../config/ai");

const MASTER_PROMPT = require(
  "../chatbot/chatbot.prompt"
);

const ChatLog = require(
  "../models/ChatLog"
);

/*
========================
CHATBOT
========================
*/

exports.chatWithBot = async (
  req,
  res
) => {
  try {
    const { message } = req.body;

    /*
    ========================
    AI RESPONSE
    ========================
    */

    const completion =
      await client.chat.completions.create(
        {
          model:
            "llama-3.3-70b-versatile",

          messages: [
            {
              role: "system",

              content:
                MASTER_PROMPT,
            },

            {
              role: "user",

              content: message,
            },
          ],

          temperature: 0.5,
        }
      );

    /*
    ========================
    FINAL RESPONSE
    ========================
    */

    const response =
      completion.choices[0].message
        .content;

        /*
========================
SAVE CHAT HISTORY
========================
*/

await ChatLog.create({
  user: req.user.id,

  message,

  response,
});

    res.status(200).json({
      success: true,
      response,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,

      error: error.message,
    });
  }
};