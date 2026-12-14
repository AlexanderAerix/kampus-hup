const express = require("express");
const {
    getAdmin,
    getAdmins,
    createAdmin,
    updateAdmin,
    deleteAdmin,
} = require("../controller/admin.controller.js");

const router = express.Router();

router.get("/", getAdmin);
router.get("/:id", getAdmins);
router.post("/", createAdmin);
router.put("/:id", updateAdmin);
router.delete("/:id", deleteAdmin);

module.exports = router;