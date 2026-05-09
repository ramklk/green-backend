const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },

    month: {
      type: String,
      required: true,
    },

    year: {
      type: Number,
      required: true,
    },

    scope1Emission: {
      type: Number,
      default: 0,
    },

    scope2Emission: {
      type: Number,
      default: 0,
    },

    scope3Emission: {
      type: Number,
      default: 0,
    },

    totalEmission: {
      type: Number,
      default: 0,
    },

    greenScore: {
      type: Number,
      default: 0,
    },

    renewableEnergyUsage: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Analytics",
  analyticsSchema
);