const express = require('express');
const Matkul = require("../models/matkul_model.js");
const router = express.Router();
const {getMatkul,getMatkulById,createMatkul,updateMatkul,deleteMatkul} = require("../controller/matkul.controler.js");


router.get ('/',getMatkul);
router.get ("/:id",getMatkulById);
router.post ("/",createMatkul);
router.put("/:id",updateMatkul);
router.delete("/:id",deleteMatkul);





module.exports = router;