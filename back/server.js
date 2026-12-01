const express = require('express')
const mongoose = require('mongoose');
const cors = require('cors');
const mahasiswaRoute = require("./src/routes/mahasiswa.route.js");
const matkulRoute = require("./src/routes/matkul_route.js");
const app = express()
require("dotenv").config();
//middleware 
app.use(cors());
app.use(express.json())// agar dapat mendeteksi json di bruno
app.use(express.urlencoded({extended: true}))// agar dapat mendeteksi data dari form


//routes
app.use ("/api/Mahasiswas", mahasiswaRoute);
app.use ("/api/Matkul", matkulRoute);

const startServer = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI belum disetel");
        }
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET belum disetel");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");

        app.listen(3000, () => {
            console.log("server ini running");
        });
    } catch (error) {
        console.error("Server gagal dijalankan:", error.message);
        process.exit(1);
    }
};

startServer();