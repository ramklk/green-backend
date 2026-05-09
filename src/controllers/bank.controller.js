const Bank = require("../models/Bank");

/*
========================
GET ALL BANKS
========================
*/

exports.getAllBanks = async (req, res) => {
  try {
    const banks = await Bank.find({
      active: true,
    });

    res.status(200).json({
      success: true,
      count: banks.length,
      banks,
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
GET SINGLE BANK
========================
*/

exports.getSingleBank = async (
  req,
  res
) => {
  try {
    const bank = await Bank.findById(
      req.params.id
    );

    if (!bank) {
      return res.status(404).json({
        success: false,
        message: "Bank not found",
      });
    }

    res.status(200).json({
      success: true,
      bank,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};