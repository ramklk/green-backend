const Company = require("../models/Company");

const Analytics = require(
  "../models/Analytics"
);

/*
========================
DASHBOARD SUMMARY
========================
*/

exports.getDashboardSummary =
  async (req, res) => {
    try {
      const company =
        await Company.findOne({
          user: req.user.id,
        });

      if (!company) {
        return res.status(404).json({
          success: false,
          message:
            "Company not found",
        });
      }

      res.status(200).json({
        success: true,

        dashboard: {
          companyName:
            company.companyName,

          greenScore:
            company.greenScore,

          totalEmission:
            company.totalEmission,

          scope1:
            company.scope1Emission,

          scope2:
            company.scope2Emission,

          scope3:
            company.scope3Emission,

          renewableEnergy:
            company.renewableEnergyUsage,

          certifications:
            company.certifications,
        },
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  };

/*
========================
EMISSION TRENDS
========================
*/

exports.getEmissionTrends =
  async (req, res) => {
    try {
      /*
      ========================
      FIND COMPANY
      ========================
      */

      const company =
        await Company.findOne({
          user: req.user.id,
        });

      /*
      ========================
      COMPANY NOT FOUND
      ========================
      */

      if (!company) {
        return res.status(404).json({
          success: false,

          message:
            "Company profile not found",
        });
      }

      /*
      ========================
      GET ANALYTICS
      ========================
      */

      const trends =
        await Analytics.find({
          company: company._id,
        }).sort({
          createdAt: 1,
        });

      /*
      ========================
      RESPONSE
      ========================
      */

      res.status(200).json({
        success: true,

        trends,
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
GREENSCORE ANALYTICS
========================
*/

exports.getGreenScoreAnalytics =
  async (req, res) => {
    try {
      const company =
        await Company.findOne({
          user: req.user.id,
        });

      const analytics =
        await Analytics.find({
          company: company._id,
        }).sort({
          createdAt: 1,
        });

      const scores =
        analytics.map((item) => ({
          month: item.month,

          greenScore:
            item.greenScore,
        }));

      res.status(200).json({
        success: true,

        scores,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  };

/*
========================
INDUSTRY COMPARISON
========================
*/

exports.getIndustryComparison =
  async (req, res) => {
    try {
      const company =
        await Company.findOne({
          user: req.user.id,
        });

      const industryCompanies =
        await Company.find({
          industry:
            company.industry,
        });

      const totalEmission =
        industryCompanies.reduce(
          (acc, item) =>
            acc + item.totalEmission,
          0
        );

      const averageEmission =
        totalEmission /
        industryCompanies.length;

      res.status(200).json({
        success: true,

        yourEmission:
          company.totalEmission,

        industryAverage:
          averageEmission,

        betterThanIndustry:
          company.totalEmission <
          averageEmission,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  };

/*
========================
SUSTAINABILITY INSIGHTS
========================
*/

exports.getSustainabilityInsights =
  async (req, res) => {
    try {
      const company =
        await Company.findOne({
          user: req.user.id,
        });

      const insights = [];

      if (
        company.scope1Emission >
        1000
      ) {
        insights.push(
          "Reduce fossil fuel dependency."
        );
      }

      if (
        company.scope2Emission >
        1000
      ) {
        insights.push(
          "Switch to renewable electricity."
        );
      }

      if (
        company.scope3Emission >
        500
      ) {
        insights.push(
          "Optimize logistics and travel."
        );
      }

      if (
        company.greenScore < 60
      ) {
        insights.push(
          "Improve ESG practices to increase GreenScore."
        );
      }

      if (
        company.certifications
          .length === 0
      ) {
        insights.push(
          "Obtain ISO 14001 sustainability certification."
        );
      }

      res.status(200).json({
        success: true,

        insights,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Server Error",
      });
    }
  };