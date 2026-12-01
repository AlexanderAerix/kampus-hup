const express = require('express')
const mongoose = require('mongoose');
const Mahasiswa = require("./src/models/mahasiswa_model.js");
const Matkul = require("./src/models/matkul_model.js");
const mahasiswaRoute = require("./src/routes/mahasiswa.route.js");
const matkulRoute = require("./src/routes/matkul_route.js");
const app = express()
// const authRoute = require("./src/routes/auth.route.js");
require("dotenv").config();
//middleware 
app.use(express.json())// agar dapat mendeteksi json di bruno
app.use(express.urlencoded({extended: true}))// agar dapat mendeteksi data dari form


//routes
app.use ("/api/Mahasiswas", mahasiswaRoute);
app.use ("/api/Matkul", matkulRoute);


app.listen(3000,()=>{
console.log ("server ini  running");
});

mongoose.connect("mongodb+srv://usertrake_db_user:o6Z2Zy3iHpjPfLMo@backenddb.quwkpru.mongodb.net/Node-API")
.then(()=> {
    console.log("MongoDB connected successfully");
})
.catch(()=> {
    console.log("MongoDB connection failed");
})