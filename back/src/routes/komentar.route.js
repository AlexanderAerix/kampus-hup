const express = require("express");
const {
    getKomentar,
    getKomentarById,
    createKomentar,
    updateKomentar,
    deleteKomentar
} = require("../controller/komentar.controller.js");
const { authMiddleware } = require("../middleware/auth.js");

const router = express.Router();

router.get("/", getKomentar);
router.get("/:id", getKomentarById);
router.post("/", authMiddleware, createKomentar);
router.put("/:id", updateKomentar);
router.delete("/:id", deleteKomentar);

module.exports = router;
