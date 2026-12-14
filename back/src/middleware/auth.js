const { verifyAccessToken } = require("../setup/jawat_Token");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token =
      (authHeader && authHeader.split(" ")[1]) || req.cookies?.access_token;

    if (!token) {
      return res.status(401).json({
        error: "Unauthorized",
        message: "Token tidak ditemukan!",
      });
    }

    const decoded = verifyAccessToken(token);
    req.user = decoded;

    next();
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
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        error: "Unauthorized",
        message: "Autentikasi pengguna tidak valid!",
        user: req.user,
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: "Forbidden",
        message: "Anda tidak memiliki hak akses untuk melakukan aksi ini!",
        user: req.user,
      });
    }

    next();
  };
};

module.exports = { authMiddleware, authorizeRoles };