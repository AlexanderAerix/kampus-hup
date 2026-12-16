const mongoose = require("mongoose");
const { Berita } = require("../models/berita_model.js");

const getBerita = async (req, res) => {
    try {
        const berita = await Berita.find({}).sort({ createdAt: -1 }).lean();
        return res.status(200).json(berita);



    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Gagal mengambil berita." });
    }
};

const getBeritaById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "ID berita tidak valid." });
        }

        const berita = await Berita.findById(req.params.id).lean();
        if (!berita) {
            return res.status(404).json({ message: "Berita tidak ditemukan." });
        }
        return res.status(200).json(berita);



    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Gagal mengambil berita." });
    }
};

const createBerita = async (req, res) => {
    try {
        const berita = await Berita.create({
            judul: req.body.judul,
            slug: req.body.slug,
            ringkasan: req.body.ringkasan,
            isi: req.body.isi,
            kategori: req.body.kategori,
            penulis: req.user.username,
            gambar: req.body.gambar,
            tags: req.body.tags
        });
        return res.status(201).json(berita);


    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error(error);
        return res.status(500).json({ message: "Gagal membuat berita." });
    }
};

const updateBerita = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "ID berita tidak valid." });
        }

        const updates = {};
        for (const field of [
            "judul",    
            "slug",
            "ringkasan",
            "isi",
            "kategori",
            "gambar",
            "tags"
        ]) {
            if (Object.hasOwn(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        const berita = await Berita.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        ).lean();

        if (!berita) {
            return res.status(404).json({ message: "Berita tidak ditemukan." });
        }
        return res.status(200).json(berita);



    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error(error);
        return res.status(500).json({ message: "Gagal memperbarui berita." });
    }
};

const deleteBerita = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "ID berita tidak valid." });
        }

        const berita = await Berita.findByIdAndDelete(req.params.id);
        if (!berita) {
            return res.status(404).json({ message: "Berita tidak ditemukan." });
        }
        return res.status(200).json({ message: "Berita berhasil dihapus." });


        
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Gagal menghapus berita." });
    }
};

module.exports = {
    getBerita,
    getBeritaById,
    createBerita,
    updateBerita,
    deleteBerita
};