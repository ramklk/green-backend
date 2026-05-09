const ChatLog = require(
  "../models/ChatLog"
);

/*
========================
GET CHAT HISTORY
========================
*/

exports.getChatHistory =
  async (req, res) => {
    try {
      const chats =
        await ChatLog.find({
          user: req.user.id,
        }).sort({
          createdAt: -1,
        });

      res.status(200).json({
        success: true,

        count: chats.length,

        chats,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,

        message:
          "Server Error",
      });
    }
  };

/*
========================
DELETE CHAT HISTORY
========================
*/

exports.deleteChatHistory =
  async (req, res) => {
    try {
      await ChatLog.deleteMany({
        user: req.user.id,
      });

      res.status(200).json({
        success: true,

        message:
          "Chat history deleted successfully",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,

        message:
          "Server Error",
      });
    }
  };