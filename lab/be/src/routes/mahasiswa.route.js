const express = require('express');
const Mahasiswa = require("../models/mahasiswa_model.js");
const router = express.Router();
const {getMahasiswa,getMahasiswas,createMahasiswa,updateMahasiswa,deleteMahasiswa} = require("../controller/mahasiswa.controller.js");
const {login} = require("../controller/auth.controller.js");

router.get ('/',getMahasiswa);
router.get ("/:id",getMahasiswas);
router.post ("/",createMahasiswa);
router.put("/:id",updateMahasiswa);
router.delete("/:id",deleteMahasiswa);
router.post("/login", login);




module.exports = router;