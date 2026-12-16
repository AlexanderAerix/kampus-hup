const express = require("express");
const {
    getForum,
    getForumById,
    createForum,
    updateForum,
    deleteForum
} = require("../controller/forum.controller.js");
const { authMiddleware } = require("../middleware/auth.js");

const router = express.Router();

router.get("/", getForum);
router.get("/:id", getForumById);
router.post("/", authMiddleware, createForum);
router.put("/:id", updateForum);
router.delete("/:id", deleteForum);

module.exports = router;
