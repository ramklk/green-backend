const mongoose = require("mongoose");

const bankSchema = new mongoose.Schema(
  {
    bankName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    shortName: {
      type: String,
      required: true,
      uppercase: true,
    },

    

    customerCare: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      default: "",
    },

    greenFinancingAvailable: {
      type: Boolean,
      default: true,
    },

    supportedCategories: [
      {
        type: String,
      },
    ],

    description: {
      type: String,
      default: "",
    },

    sustainabilityRating: {
      type: Number,
      default: 0,
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Bank",
  bankSchema
);