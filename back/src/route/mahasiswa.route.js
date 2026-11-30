const express = require('express');
const Mahasiswa = require("../models/mahasiswa_model.js");
const router = express.Router();
const {getMahasiswa,getMahasiswas,createMahasiswa,updateMahasiswa,deleteMahasiswa,getSignup} = require("../controller/mahasiswa.controler.js");


router.get ("/signup",getSignup);



router.get ('/',getMahasiswa);
router.get ("/:id",getMahasiswas);
router.post ("/",createMahasiswa);
router.put("/:id",updateMahasiswa);
router.delete("/:id",deleteMahasiswa);

module.exports = router;

