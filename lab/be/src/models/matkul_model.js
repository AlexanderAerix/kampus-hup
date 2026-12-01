// lab/be/src/models/matakuliah_model.js
const mongoose = require("mongoose");

const MatkulSchema = new mongoose.Schema({
    topik: {
        type: String,
        required: true,
    },
    sks: {
        type: Number,
        required: true,
        default: 1,
    },
    
    pertemuan: {
        type: Number,
        required: false,
        default: 0,
    },
    mahasiswaId: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Mahasiswa",
            required: false,
        }
    ]
},

  {
        timestamps: true,
    }
);

const Matkul = mongoose.model("Matkul", MatkulSchema);
module.exports = { Matkul };