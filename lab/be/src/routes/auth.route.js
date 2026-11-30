
// const express = require("express");
// const router = express.Router();
// const verifyToken = require("../middleware/auth.middleware.js");
// const Mahasiswa = require("../models/mahasiswa_model.js");
// const jawat = require("../setup/jawat.js");

// router.get("/profile", verifyToken, async (req, res) => {
//     try {
//         const user = await Mahasiswa.findById(req.user.id)
//             .select("-password");

//         if (!user) {
//             return res.status(404).json({
//                 message: "User tidak ditemukan"
//             });
//         }

//         res.json({
//             message: "Berhasil mengakses profil",
//             user
//         });

//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         });
//     }
// });

// const {
//     register,
//     login
// } = require("../controller/auth.controller.js");

// router.post("/register", register);
// router.post("/login", login);

// module.exports = router;
