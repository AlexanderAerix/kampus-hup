const express = require('express')
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const { Mahasiswa } = require("./src/models/mahasiswa_model.js");
const { Matkul } = require("./src/models/matkul_model.js");
const mahasiswaRoute = require("./src/routes/mahasiswa.route.js");
const matkulRoute = require("./src/routes/matkul_route.js");
const adminRoute = require("./src/routes/admin.route.js");
const KRSRoute = require("./src/routes/KRS.route.js");
const DosenRoute = require("./src/routes/Dosen.route.js");
const beritaRoute = require("./src/routes/berita.route.js");
const forumRoute = require("./src/routes/forum.route.js");
const komentarRoute = require("./src/routes/komentar.route.js");
const app = express()
// const authRoute = require("./src/routes/auth.route.js");
require("dotenv").config({ path: path.join(__dirname, ".env") });
//middleware 
app.use(cors());
app.use(express.json())// agar dapat mendeteksi json di bruno
app.use(express.urlencoded({extended: true}))// agar dapat mendeteksi data dari form


//routes
app.use ("/api/Mahasiswas", mahasiswaRoute);
app.use ("/api/Matkul", matkulRoute);
app.use ("/api/Admin", adminRoute);
app.use ("/api/KRS", KRSRoute);
app.use ("/api/Dosen", DosenRoute);
app.use ("/api/Berita", beritaRoute);
app.use ("/api/Forum", forumRoute);
app.use ("/api/Komentar", komentarRoute);


app.listen(3000,()=>{
console.log ("server ini  running");
});

mongoose.connect("mongodb+srv://usertrake_db_user:o6Z2Zy3iHpjPfLMo@backenddb.quwkpru.mongodb.net/Node-API")
.then(async()=> {
    console.log("MongoDB connected successfully");

    await Mahasiswa.updateMany({}, { $set: { matkul: [] } });
    const matkuls = await Matkul.find({}).select("_id mahasiswaId");
    for (const matkul of matkuls) {
        if (matkul.mahasiswaId && matkul.mahasiswaId.length > 0) {
            await Mahasiswa.updateMany(
                { _id: { $in: matkul.mahasiswaId } },
                { $addToSet: { matkul: matkul._id } }
            );
        }
    }
    console.log("Relasi mahasiswa dan mata kuliah disinkronkan");
})
.catch(()=> {
    console.log("MongoDB connection failed");
})