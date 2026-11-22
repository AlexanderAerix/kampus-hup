const express = require('express');
const Mahasiswa = require("../models/mahasiswa_model.js");
const router = express.Router();
const {getMahasiswa,getMahasiswas,createMahasiswa,updateMahasiswa,deleteMahasiswa} = require("../controller/mahasiswa.controller.js");


router.get ('/',getMahasiswas);
router.get ("/:id",getMahasiswa);
router.post ("/",createMahasiswa);
router.put("/:id",updateMahasiswa);
router.delete("/:id",deleteMahasiswa);

module.exports = router;