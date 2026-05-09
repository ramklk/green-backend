const mongoose = require("mongoose");

const dotenv = require("dotenv");

const Bank = require("../models/Bank");

dotenv.config();

/*
========================
DATABASE CONNECTION
========================
*/

mongoose.connect(process.env.MONGO_URI);

/*
========================
BANK DATA
========================
*/

const banks = [
  {
    bankName: "State Bank of India",
    shortName: "SBI",
    headquarters: "Mumbai",
    customerCare: "1800-1234",
    email: "contact@sbi.co.in",

    greenFinancingAvailable: true,

    supportedCategories: [
      "Solar Energy",
      "EV Financing",
      "MSME Sustainability",
      "Renewable Energy",
    ],

    description:
      "India's largest public sector bank offering green financing solutions.",

    sustainabilityRating: 9,
  },

  {
    bankName: "HDFC Bank",
    shortName: "HDFC",
    headquarters: "Mumbai",

    customerCare: "1800-202-6161",

    email: "support@hdfcbank.com",

    greenFinancingAvailable: true,

    supportedCategories: [
      "Green Buildings",
      "Renewable Energy",
      "Solar Loans",
      "Electric Vehicles",
    ],

    description:
      "Private bank supporting ESG and sustainability financing.",

    sustainabilityRating: 8,
  },

  {
    bankName: "ICICI Bank",
    shortName: "ICICI",
    

    headquarters: "Mumbai",

    customerCare: "1800-1080",

    email: "care@icicibank.com",

    greenFinancingAvailable: true,

    supportedCategories: [
      "ESG Financing",
      "Green Infrastructure",
      "Solar Energy",
    ],

    description:
      "ICICI provides sustainability-linked financing and green lending.",

    sustainabilityRating: 8,
  },

  {
    bankName: "Axis Bank",
    shortName: "AXIS",


    headquarters: "Mumbai",

    customerCare: "1860-419-5555",

    email: "support@axisbank.com",

    greenFinancingAvailable: true,

    supportedCategories: [
      "EV Loans",
      "Green Business Loans",
      "Renewable Energy",
    ],

    description:
      "Axis Bank offers sustainable business financing products.",

    sustainabilityRating: 7,
  },
];

/*
========================
IMPORT DATA
========================
*/

const importData = async () => {
  try {
    await Bank.deleteMany();

    await Bank.insertMany(banks);

    console.log("Banks Seeded Successfully");

    process.exit();
  } catch (error) {
    console.error(error);

    process.exit(1);
  }
};

importData();