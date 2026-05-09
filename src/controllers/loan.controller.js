const LoanScheme = require(
  "../models/LoanScheme"
);

/*
========================
GET ALL LOANS
========================
*/

exports.getAllLoans = async (
  req,
  res
) => {
  try {
    const loans =
      await LoanScheme.find({
        active: true,
      }).populate(
        "bank",
        "bankName shortName"
      );

    res.status(200).json({
      success: true,
      count: loans.length,
      loans,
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
GET LOANS BY BANK
========================
*/

exports.getLoansByBank = async (
  req,
  res
) => {
  try {
    const bankName =
      req.params.bankName;

    const loans =
      await LoanScheme.find()
        .populate("bank")
        .then((items) =>
          items.filter(
            (loan) =>
              loan.bank.shortName.toLowerCase() ===
              bankName.toLowerCase()
          )
        );

    res.status(200).json({
      success: true,
      count: loans.length,
      loans,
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
COMPARE INTEREST RATES
========================
*/

exports.compareInterestRates =
  async (req, res) => {
    try {
      const loans =
        await LoanScheme.find({
          active: true,
        })
          .sort({
            interestRate: 1,
          })
          .populate(
            "bank",
            "bankName shortName"
          );

      res.status(200).json({
        success: true,
        loans,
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
RECOMMEND LOANS
========================
*/

const Company = require(
  "../models/Company"
);

exports.recommendLoans =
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

      if (!company) {
        return res.status(404).json({
          success: false,

          message:
            "Company profile not found",
        });
      }

      /*
      ========================
      FIND ELIGIBLE LOANS
      ========================
      */

      const loans =
        await LoanScheme.find({
          minimumGreenScore: {
            $lte:
              company.greenScore,
          },

          eligibleIndustries:
            company.industry,

          active: true,
        }).populate(
          "bank",
          "bankName shortName"
        );

      /*
      ========================
      RECOMMENDATION SCORE
      ========================
      */

      const recommendedLoans =
        loans.map((loan) => {
          let score = 0;

          /*
          LOWER INTEREST
          */

          if (
            loan.interestRate < 8
          ) {
            score += 20;
          }

          /*
          RENEWABLE BONUS
          */

          if (
            company.renewableEnergyUsage >
            50
          ) {
            score += 20;
          }

          /*
          SUBSIDY BONUS
          */

          if (
            loan.governmentSubsidyAvailable
          ) {
            score += 15;
          }

          /*
          HIGH GREENSCORE BONUS
          */

          if (
            company.greenScore >
            75
          ) {
            score += 25;
          }

          return {
            loan,

            recommendationScore:
              score,
          };
        });

      /*
      ========================
      SORT BEST FIRST
      ========================
      */

      recommendedLoans.sort(
        (a, b) =>
          b.recommendationScore -
          a.recommendationScore
      );

      /*
      ========================
      RESPONSE
      ========================
      */

      res.status(200).json({
        success: true,

        company: {
          industry:
            company.industry,

          greenScore:
            company.greenScore,

          renewableEnergyUsage:
            company.renewableEnergyUsage,
        },

        recommendations:
          recommendedLoans,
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