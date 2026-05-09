const User = require("../models/User");
const bcrypt = require("bcryptjs");

const generateToken = require("../utils/generateToken");

/*
========================
REGISTER USER
========================
*/

exports.registerUser = async (req, res) => {
  try {
    const {
      companyName,
      email,
      password,
      industry,
      size,
      annualRevenue,
    } = req.body;

    /*
    ========================
    CHECK EXISTING USER
    ========================
    */

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    /*
    ========================
    HASH PASSWORD
    ========================
    */

    const salt = await bcrypt.genSalt(12);

    const hashedPassword = await bcrypt.hash(
      password,
      salt
    );

    /*
    ========================
    CREATE USER
    ========================
    */

    const user = await User.create({
      companyName,
      email,
      password: hashedPassword,
      industry,
      size,
      annualRevenue,
    });

    /*
    ========================
    GENERATE JWT TOKEN
    ========================
    */

    const token = generateToken(
      user._id,
      user.role
    );

    /*
    ========================
    STORE TOKEN IN COOKIE
    ========================
    */

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    /*
    ========================
    RESPONSE
    ========================
    */

    res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      user,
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
LOGIN USER
========================
*/

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    /*
    ========================
    FIND USER
    ========================
    */

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    /*
    ========================
    PASSWORD MATCH
    ========================
    */

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    /*
    ========================
    GENERATE TOKEN
    ========================
    */

    const token = generateToken(
      user._id,
      user.role
    );

    /*
    ========================
    SAVE COOKIE
    ========================
    */

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    /*
    ========================
    RESPONSE
    ========================
    */

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user,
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
GET PROFILE
========================
*/

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(
      req.user.id
    ).select("-password");

    res.status(200).json({
      success: true,
      user,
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
LOGOUT USER
========================
*/

exports.logoutUser = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
    });

    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};