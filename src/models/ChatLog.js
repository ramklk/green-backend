const mongoose = require("mongoose");

const chatLogSchema =
  new mongoose.Schema(
    {
      user: {
        type:
          mongoose.Schema.Types
            .ObjectId,

        ref: "User",

        required: true,
      },

      message: {
        type: String,

        required: true,
      },

      response: {
        type: String,

        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "ChatLog",
  chatLogSchema
);