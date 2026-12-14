const express = require("express");
const {
    getDosen,
    getDosens,
    createDosen,
    updateDosen,
    deleteDosen,
} = require("../controller/Dosen.controller.js");

const router = express.Router();

router.get("/", getDosen);
router.get("/:id", getDosens);
router.post("/", createDosen);
router.put("/:id", updateDosen);
router.delete("/:id", deleteDosen);

module.exports = router;