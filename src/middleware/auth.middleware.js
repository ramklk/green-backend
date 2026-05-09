const jwt = require("jsonwebtoken");

const authMiddleware = async (
  req,
  res,
  next
) => {
  try {
    let token;

    /*
    ========================
    TOKEN FROM HEADER
    ========================
    */

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith(
        "Bearer"
      )
    ) {
      token =
        req.headers.authorization.split(" ")[1];
    }

    /*
    ========================
    TOKEN FROM COOKIE
    ========================
    */

    if (!token && req.cookies.token) {
      token = req.cookies.token;
    }

    /*
    ========================
    NO TOKEN
    ========================
    */

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    /*
    ========================
    VERIFY JWT
    ========================
    */

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();
  } catch (error) {
    console.error(error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;