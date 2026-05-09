const mongoose = require("mongoose");

const loanSchemeSchema = new mongoose.Schema(
  {
    /*
    ========================
    CONNECTED BANK
    ========================
    */

    bank: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Bank",
      required: true,
    },

    /*
    ========================
    BASIC DETAILS
    ========================
    */

    schemeName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    /*
    ========================
    LOAN DETAILS
    ========================
    */

    interestRate: {
      type: String,
      required: true,
    },

    processingFee: {
      type: String,
      default: 0,
    },

    maxLoanAmount: {
      type: String,
      required: true,
    },

    minLoanAmount: {
      type: Number,
      default: 0,
    },

    loanTenure: {
      type: String,
      default: "5 years",
    },

    /*
    ========================
    ELIGIBILITY
    ========================
    */

    minimumGreenScore: {
      type: Number,
      default: 50,
    },

    eligibleIndustries: [
      {
        type: String,
      },
    ],

    requiredDocuments: [
      {
        type: String,
      },
    ],

    /*
    ========================
    ESG / GREEN INFO
    ========================
    */

    renewableEnergyRequired: {
      type: Boolean,
      default: false,
    },

    governmentSubsidyAvailable: {
      type: Boolean,
      default: false,
    },

    carbonReportingRequired: {
      type: Boolean,
      default: false,
    },

    sustainabilityCertificationRequired: {
      type: Boolean,
      default: false,
    },

    /*
    ========================
    STATUS
    ========================
    */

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
  "LoanScheme",
  loanSchemeSchema
);