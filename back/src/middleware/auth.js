const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const [scheme, bearerToken] = authHeader?.split(" ") || [];
    const token = scheme === "Bearer"
      ? bearerToken
      : req.cookies?.access_token;

    if (!token) {
      return res.status(401).json({
        error: "Unauthorized",
        message: "Token tidak ditemukan!",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    return next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    return res.status(401).json({
      error: {
        name: error.name,
        message: error.message,
      },
    });
  }
};

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.user?.status || req.user?.role;
    if (!userRole) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized",
        message: "Autentikasi pengguna tidak valid!"
      });
    }

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        error: "Forbidden",
        message: "Anda tidak memiliki hak akses untuk melakukan aksi ini!"
      });
    }

    return next();
  };
};

module.exports = { authMiddleware, authorizeRoles };