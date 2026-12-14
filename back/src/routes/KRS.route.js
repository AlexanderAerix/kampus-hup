const express = require("express");
const {
    getKRS,
    getKRSs,
    createKRS,
    updateKRS,
    deleteKRS,
} = require("../controller/KRS.controller.js");

const router = express.Router();

router.get("/", getKRS);
router.get("/:id", getKRSs);
router.post("/", createKRS);
router.put("/:id", updateKRS);
router.delete("/:id", deleteKRS);

module.exports = router;