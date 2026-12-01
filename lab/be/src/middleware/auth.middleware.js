
// const jwt = require("jsonwebtoken");
// const dotenv = require("dotenv");
// dotenv.config();
// const secret = process.env.JWT_SECRET ;


// const verifyToken = (req, res, next) => {
// // const authHeader = req.headers['authorization'];
// //   const token = authHeader && authHeader.split(' ')[1];
//     // Ambil token dari header
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//         return res.status(401).json({
//             message: "Token tidak ditemukan"
//         });
//     }

//     const token = authHeader.split(" ")[1];

//     try {

//         // Verifikasi token
//         const decoded = jwt.verify(
//             token,
//             process.env.JWT_SECRET,
//             { algorithms: ["HS256"] }
//         );

//         // Simpan identitas user ke request
//         req.user = decoded;

//         next();

//     } catch (error) {

//         return res.status(401).json({
//             message: "Token tidak valid atau sudah expired"
//         });

//     }
// };

// module.exports = verifyToken;
