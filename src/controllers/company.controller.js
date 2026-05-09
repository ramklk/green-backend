const Company = require("../models/Company");

const {
  calculateCarbonEmission,
} = require("../services/carbon.service");

const {
  calculateGreenScore,
} = require("../services/greenscore.service");

const Analytics = require(
  "../models/Analytics"
);

/*
========================
CREATE COMPANY PROFILE
========================
*/

exports.createCompanyProfile =
  async (req, res) => {
    try {
      const data = req.body;

      /*
      ========================
      CARBON CALCULATION
      ========================
      */

      const emissionData =
        calculateCarbonEmission(
          data
        );

      /*
      ========================
      GREENSCORE
      ========================
      */

      const scoreData =
        calculateGreenScore({
          ...data,

          totalEmission:
            emissionData.total,
        });

      /*
      ========================
      CREATE COMPANY
      ========================
      */

      const company =
        await Company.create({
          user: req.user.id,

          ...data,

          scope1Emission:
            emissionData.scope1,

          scope2Emission:
            emissionData.scope2,

          scope3Emission:
            emissionData.scope3,

          totalEmission:
            emissionData.total,

          greenScore:
            scoreData.greenScore,
        });

      /*
      ========================
      SAVE ANALYTICS RECORD
      ========================
      */

      const currentDate =
        new Date();

      const month =
        currentDate.toLocaleString(
          "default",
          {
            month: "long",
          }
        );

      const year =
        currentDate.getFullYear();

      await Analytics.create({
        company: company._id,

        month,

        year,

        scope1Emission:
          emissionData.scope1,

        scope2Emission:
          emissionData.scope2,

        scope3Emission:
          emissionData.scope3,

        totalEmission:
          emissionData.total,

        greenScore:
          scoreData.greenScore,

        renewableEnergyUsage:
          data.renewableEnergyUsage,
      });

      /*
      ========================
      RESPONSE
      ========================
      */

      res.status(201).json({
        success: true,

        message:
          "Company profile created successfully",

        emissions:
          emissionData,

        greenScore:
          scoreData,

        company,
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
GET MY COMPANY
========================
*/

exports.getMyCompany =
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
            "Company profile not found",
        });
      }

      res.status(200).json({
        success: true,

        company,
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
UPDATE COMPANY PROFILE
========================
*/

exports.updateCompanyProfile =
  async (req, res) => {
    try {
      let company =
        await Company.findOne({
          user: req.user.id,
        });

      if (!company) {
        return res.status(404).json({
          success: false,

          message:
            "Company profile not found",
        });
      }

      /*
      ========================
      UPDATE DATA
      ========================
      */

      const updatedData = {
        ...company.toObject(),

        ...req.body,
      };

      /*
      ========================
      RECALCULATE EMISSIONS
      ========================
      */

      const emissionData =
        calculateCarbonEmission(
          updatedData
        );

      /*
      ========================
      RECALCULATE GREENSCORE
      ========================
      */

      const scoreData =
        calculateGreenScore({
          ...updatedData,

          totalEmission:
            emissionData.total,
        });

      /*
      ========================
      UPDATE COMPANY
      ========================
      */

      company =
        await Company.findByIdAndUpdate(
          company._id,
          {
            ...updatedData,

            scope1Emission:
              emissionData.scope1,

            scope2Emission:
              emissionData.scope2,

            scope3Emission:
              emissionData.scope3,

            totalEmission:
              emissionData.total,

            greenScore:
              scoreData.greenScore,
          },
          {
            new: true,
          }
        );

      /*
      ========================
      SAVE ANALYTICS SNAPSHOT
      ========================
      */

      const currentDate =
        new Date();

      const month =
        currentDate.toLocaleString(
          "default",
          {
            month: "long",
          }
        );

      const year =
        currentDate.getFullYear();

      await Analytics.create({
        company: company._id,

        month,

        year,

        scope1Emission:
          emissionData.scope1,

        scope2Emission:
          emissionData.scope2,

        scope3Emission:
          emissionData.scope3,

        totalEmission:
          emissionData.total,

        greenScore:
          scoreData.greenScore,

        renewableEnergyUsage:
          updatedData.renewableEnergyUsage,
      });

      /*
      ========================
      RESPONSE
      ========================
      */

      res.status(200).json({
        success: true,

        message:
          "Company profile updated successfully",

        company,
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
DELETE COMPANY PROFILE
========================
*/

exports.deleteCompanyProfile =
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
            "Company profile not found",
        });
      }

      /*
      ========================
      DELETE ANALYTICS
      ========================
      */

      await Analytics.deleteMany({
        company: company._id,
      });

      /*
      ========================
      DELETE COMPANY
      ========================
      */

      await Company.findByIdAndDelete(
        company._id
      );

      res.status(200).json({
        success: true,

        message:
          "Company profile deleted successfully",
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