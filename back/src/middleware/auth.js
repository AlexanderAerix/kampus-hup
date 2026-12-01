
const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    try {
        // Mengambil token dari Header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Token tidak ditemukan"
            });
        }

        const token = authHeader.split(" ")[1];

        // Memverifikasi token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Menyimpan informasi user ke request
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token tidak valid atau sudah kedaluwarsa"
        });
    }
};

module.exports = verifyToken;
