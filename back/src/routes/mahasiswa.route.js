const express = require('express');
const router = express.Router();
const {getMahasiswa,getMahasiswas,createMahasiswa,updateMahasiswa,deleteMahasiswa} = require("../controller/mahasiswa.controler.js");
const {login, register} = require("../controller/auth.controller.js");

router.get ('/',getMahasiswa);
router.get ("/:id",getMahasiswas);
router.post ("/",createMahasiswa);
router.put("/:id",updateMahasiswa);
router.delete("/:id",deleteMahasiswa);
router.post("/register", register);
router.post("/login", login);




module.exports = router;