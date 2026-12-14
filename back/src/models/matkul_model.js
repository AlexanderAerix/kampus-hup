// lab/be/src/models/matakuliah_model.js
const mongoose = require("mongoose");

const MatkulSchema = new mongoose.Schema({
    topik: {
        type: String,
        required: true,
    },
    sks: {
        type: Number,
        required: false,
        default: 1,
    },
    mahasiswaId: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Mahasiswa",
            required: false,
        }
    ],
    dosenId: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Dosen",
            required: false,
        }
    ],
    KRS_id: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "KRS",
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