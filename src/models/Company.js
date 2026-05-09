const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    industry: {
      type: String,
      required: true,
    },

    size: {
      type: String,
      enum: ["small", "medium", "large"],
      default: "small",
    },

    annualRevenue: {
      type: Number,
      default: 0,
    },

    electricityUsage: {
      type: Number,
      default: 0,
    },

    waterUsage: {
      type: Number,
      default: 0,
    },

    fuelConsumption: {
      type: Number,
      default: 0,
    },

    travelDistance: {
      type: Number,
      default: 0,
    },

    wasteGenerated: {
      type: Number,
      default: 0,
    },

    renewableEnergyUsage: {
      type: Number,
      default: 0,
    },

    sustainabilityGoals: [
      {
        type: String,
      },
    ],

    certifications: [
      {
        type: String,
      },
    ],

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
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Company",
  companySchema
);