const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    industry: {
      type: String,
      default: "",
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

    greenScore: {
      type: Number,
      default: 0,
    },

    carbonFootprint: {
      type: Number,
      default: 0,
    },

    role: {
      type: String,
      enum: ["company", "admin"],
      default: "company",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);