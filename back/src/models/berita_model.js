// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const BeritaSchema = new mongoose.Schema({
    judul: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: false,
    },
    ringkasan: {
        type: String,
        required: false,
    },
    isi: {
        type: String,
        required: true,
    },
    kategori: {

    },
    penulis: {
        type: String,
        required: true,
    },
   
    gambar: {
        type: String,
        required: false,
    },
    tags: {
        type: String,
        required: false,
    },

},
    {
        timestamps: true,
    }
);

const Berita = mongoose.model("Berita", BeritaSchema);
module.exports = { Berita };