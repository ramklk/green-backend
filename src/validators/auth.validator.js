const validateRegister = (req, res, next) => {
  const {
    companyName,
    email,
    password,
    industry,
    annualRevenue,
  } = req.body;

  /*
  ========================
  CHECK EMPTY FIELDS
  ========================
  */

  if (
    !companyName ||
    !email ||
    !password ||
    !industry
  ) {
    return res.status(400).json({
      success: false,
      message: "All required fields must be filled",
    });
  }

  /*
  ========================
  EMAIL REGEX VALIDATION
  ========================
  */

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  /*
  ========================
  PASSWORD VALIDATION
  ========================
  */

  // Minimum 8 chars
  // 1 uppercase
  // 1 lowercase
  // 1 number
  // 1 special character

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!passwordRegex.test(password)) {
    return res.status(400).json({
      success: false,
      message:
        "Password must contain uppercase, lowercase, number and special character",
    });
  }

  /*
  ========================
  REVENUE VALIDATION
  ========================
  */

  if (annualRevenue < 0) {
    return res.status(400).json({
      success: false,
      message: "Annual revenue cannot be negative",
    });
  }

  next();
};

module.exports = {
  validateRegister,
};