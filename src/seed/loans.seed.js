const mongoose = require("mongoose");

const dotenv = require("dotenv");

const Bank = require("../models/Bank");

const LoanScheme = require("../models/LoanScheme");

dotenv.config();

/*
========================
DATABASE CONNECTION
========================
*/

mongoose.connect(process.env.MONGO_URI);

/*
========================
SEED FUNCTION
========================
*/

const importLoanSchemes = async () => {
  try {
    /*
    ========================
    CLEAR OLD DATA
    ========================
    */

    await LoanScheme.deleteMany();

    /*
    ========================
    FIND BANKS
    ========================
    */

    const sbi = await Bank.findOne({
      shortName: "SBI",
    });

    const hdfc = await Bank.findOne({
      shortName: "HDFC",
    });

    const icici = await Bank.findOne({
      shortName: "ICICI",
    });


    const axis = await Bank.findOne({
      shortName: "AXIS",
    });

    /*
    ========================
    LOAN SCHEMES
    ========================
    */

    const schemes = [
     {
        bank: sbi._id,
        schemeName: "Surya Shakti - Solar Finance",
        category: "MSME/Business Term Loan",
        description: "Comprehensive loan for MSMEs and Business Enterprises for solar rooftop or ground-mounted projects (Captive & Commercial).",
        interestRate: "8.15% to 9.50% p.a (Linked to EBR/MCLR)",
        processingFee: "0.75% of loan amount + GST",
        maxLoanAmount: "10 Crores (Captive) | 50 Crores (Non-Captive/Commercial)",
        minLoanAmount: 1000000, 
        loanTenure: "Up to 10 years (Captive) | 15 years (Commercial)",
        minimumGreenScore: 65, 
        eligibleIndustries: ["Manufacturing", "Service", "Agriculture", "Co-operative Housing Societies"],
        requiredDocuments: [
          "GST Certificate & PAN",
          "Carbon Emission/Energy Audit Report (for high-value loans)",
          "Electricity Bill (Last 12 months)",
          "Technical Feasibility Report from DISCOM",
          "EPC Agreement"
        ],

        renewableEnergyRequired: true,
        governmentSubsidyAvailable: true,
        carbonReportingRequired: true,
      },

      {
        bank: hdfc._id,

        schemeName: "Sustainable Finance - Solar Rooftop & Energy Efficiency",

        category: "Corporate/Business Loan",

        description:
          "Specialized credit facility for businesses and industries to install renewable energy systems and energy-efficient machinery.",

        interestRate: "8.50% to 10.25% p.a (Linked to Repo Rate/Internal Benchmark)",

        processingFee: "Up to 1.00% of the loan amount + GST",

        maxLoanAmount: "Up to 25 Crores (Typically based on project cost and DSCR)",

        minLoanAmount: 2500000, // Typically starts higher for corporate green projects

        loanTenure: "Up to 7 - 10 Years",

        minimumGreenScore: 60, // HDFC utilizes an internal ESG (Environmental, Social, and Governance) assessment

        eligibleIndustries: [
          "Commercial Buildings",
          "Manufacturing Units",
          "Hospitals",
          "Educational Institutions",
          "Warehousing",
        ],

        requiredDocuments: [
          "Business KYC (MOA/AOA/Partnership Deed)",
          "Audited Financials for the last 3 years",
          "Solar Project Technical Feasibility Report",
          "Net Metering Approval from State Electricity Board",
          "PPA (Power Purchase Agreement) or EPC Contract",
        ],

        renewableEnergyRequired: true,
        governmentSubsidyAvailable: true, // Applicable for MSME/Retail segments
        carbonReportingRequired: true, // Often mandatory for ESG-linked financing
      },

      {
        bank: icici._id,

        schemeName: "Sustainable Finance - Solar Rooftop & Renewable Energy",

        category: "MSME/Corporate Term Loan",

        description:
          "Targeted financial assistance for businesses adopting renewable energy solutions, specifically solar rooftop installations and energy-efficient manufacturing.",

        interestRate: "8.35% to 10.50% p.a (Project-specific pricing)",

        processingFee: "Up to 1.25% of loan amount + GST",

        maxLoanAmount: "Up to 20 Crores (MSME) | Higher for Corporate ESG Projects",

        minLoanAmount: 1500000, // ₹15 Lakhs

        loanTenure: "Up to 10 Years",

        minimumGreenScore: 60, // Based on ICICI's internal ESG (Environmental, Social, & Governance) Rating

        eligibleIndustries: [
          "Manufacturing",
          "Healthcare",
          "Hospitality",
          "Cold Storage & Warehousing",
          "Textiles",
        ],

        requiredDocuments: [
          "KYC of Entity & Promoters",
          "Audited Financial Statements (Last 3 Years)",
          "Solar Technical Feasibility Report",
          "NOC from DISCOM/State Electricity Board",
          "Work Order/Agreement with Empanelled Solar Vendor",
        ],

        renewableEnergyRequired: true,
        governmentSubsidyAvailable: true,
        carbonReportingRequired: true, // Required for loans exceeding ₹5 Crores under ESG guidelines
      },
      {
        bank: axis._id,

        schemeName: "Axis Bank Rooftop Solar Finance",

        category: "MSME / Business Term Loan (Collateral-Free)",

        description:
          "A specialized collateral-free financing solution for MSMEs to adopt solar energy, aimed at reducing operational power costs and carbon emissions.",

        interestRate: "8.75% to 11.50% p.a (Project-dependent and credit-linked)",

        processingFee: "Up to 1.25% of loan amount + GST",

        maxLoanAmount: "2 Crores (Collateral-Free)",

        minLoanAmount: 1000000, // ₹10 Lakhs

        loanTenure: "4 to 7 Years",

        minimumGreenScore: 60, // Based on Axis Bank's internal ESG (Environmental, Social, and Governance) assessment

        eligibleIndustries: [
          "Manufacturing",
          "Services",
          "Warehousing",
          "Retail Chains",
          "Small-scale Industrial Units",
        ],

        requiredDocuments: [
          "Business KYC & GST Registration",
          "Audited Financials (Last 2 years)",
          "Electricity Bill (Last 6 months)",
          "Solar Quotation from Axis-partnered OEMs",
          "Technical Feasibility Report",
        ],

        renewableEnergyRequired: true,
        governmentSubsidyAvailable: true,
        carbonReportingRequired: true,
      },

    ];

    /*
    ========================
    INSERT DATA
    ========================
    */

    await LoanScheme.insertMany(schemes);

    console.log(
      "Loan Schemes Seeded Successfully"
    );

    process.exit();
  } catch (error) {
    console.error(error);

    process.exit(1);
  }
};

importLoanSchemes();