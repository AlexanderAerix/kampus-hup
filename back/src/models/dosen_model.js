// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const DosenSchema = new mongoose.Schema({
    nama: {
        type: String,
        required: true,
    },
    mataKuliah: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Matkul",
            required: false,
        }
    ],
    email: {
        type: String,
        required: true,
        unique: true
    },

},
    {
        timestamps: true,
    }
);

const Dosen = mongoose.model("Dosen", DosenSchema);
module.exports = { Dosen };