const express = require("express");
const {
    getBerita,
    getBeritaById,
    createBerita,
    updateBerita,
    deleteBerita
} = require("../controller/berita.controller.js");
const { authMiddleware, authorizeRoles } = require("../middleware/auth.js");

const router = express.Router();

router.get("/", getBerita);
router.get("/:id", getBeritaById);
router.post("/", authMiddleware, authorizeRoles("Admin"), createBerita);
router.put("/:id", authMiddleware, authorizeRoles("Admin"), updateBerita);
router.delete("/:id", authMiddleware, authorizeRoles("Admin"), deleteBerita);

module.exports = router;
