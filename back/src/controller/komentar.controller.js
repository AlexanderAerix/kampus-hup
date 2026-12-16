const mongoose = require("mongoose");
const { Komentar } = require("../models/komentar_model");
const { Forum } = require("../models/forum_model");

const populateForum = (query) =>
    query.populate("forumId", "penulis isi createdAt");

const getKomentar = async (req, res) => {
    try {
        const komentar = await populateForum(
            Komentar.find({}).sort({ createdAt: -1 })
        ).lean();
        return res.status(200).json(komentar);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Gagal mengambil komentar." });
    }
};

const getKomentarById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "ID komentar tidak valid." });
        }

        const komentar = await populateForum(
            Komentar.findById(req.params.id)
        ).lean();
        if (!komentar) {
            return res.status(404).json({ message: "Komentar tidak ditemukan." });
        }
        return res.status(200).json(komentar);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Gagal mengambil komentar." });
    }
};

const createKomentar = async (req, res) => {
    try {
        const { forumId } = req.body;
        if (typeof req.user?.username !== "string" || !req.user.username.trim()) {
            return res.status(401).json({ message: "Username pada token tidak valid." });
        }
        if (!mongoose.Types.ObjectId.isValid(forumId)) {
            return res.status(400).json({ message: "forumId tidak valid." });
        }

        const forum = await Forum.findById(forumId).select("_id");
        if (!forum) {
            return res.status(404).json({ message: "Forum tidak ditemukan." });
        }

        const komentar = await Komentar.create({
            forumId: forum._id,
            penulis: req.user.username,
            isi: req.body.isi
        });
        await Forum.updateOne(
            { _id: forum._id },
            { $addToSet: { komentar: komentar._id } }
        );

        const hasil = await populateForum(
            Komentar.findById(komentar._id)
        ).lean();
        return res.status(201).json(hasil);
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error(error);
        return res.status(500).json({ message: "Gagal membuat komentar." });
    }
};

const updateKomentar = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "ID komentar tidak valid." });
        }

        const komentarSebelumnya = await Komentar.findById(req.params.id);
        if (!komentarSebelumnya) {
            return res.status(404).json({ message: "Komentar tidak ditemukan." });
        }

        const updates = {};
        for (const field of ["isi", "likes", "dislike"]) {
            if (Object.hasOwn(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        let forumId = null;
        if (Object.hasOwn(req.body, "forumId")) {
            forumId = req.body.forumId;
            if (!mongoose.Types.ObjectId.isValid(forumId)) {
                return res.status(400).json({ message: "forumId tidak valid." });
            }

            const forum = await Forum.findById(forumId).select("_id");
            if (!forum) {
                return res.status(404).json({ message: "Forum tidak ditemukan." });
            }
            updates.forumId = forum._id;
        }

        if (Object.keys(updates).length > 0) {
            await Komentar.findByIdAndUpdate(
                req.params.id,
                { $set: updates },
                { new: true, runValidators: true }
            );
        }

        if (forumId !== null) {
            await Forum.updateMany(
                { komentar: komentarSebelumnya._id },
                { $pull: { komentar: komentarSebelumnya._id } }
            );
            await Forum.updateOne(
                { _id: forumId },
                { $addToSet: { komentar: komentarSebelumnya._id } }
            );
        }

        const hasil = await populateForum(
            Komentar.findById(req.params.id)
        ).lean();
        return res.status(200).json(hasil);
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error(error);
        return res.status(500).json({ message: "Gagal memperbarui komentar." });
    }
};

const deleteKomentar = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "ID komentar tidak valid." });
        }

        const komentar = await Komentar.findByIdAndDelete(req.params.id);
        if (!komentar) {
            return res.status(404).json({ message: "Komentar tidak ditemukan." });
        }

        await Forum.updateMany(
            { komentar: komentar._id },
            { $pull: { komentar: komentar._id } }
        );
        return res.status(200).json({ message: "Komentar berhasil dihapus." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Gagal menghapus komentar." });
    }
};

module.exports = {
    getKomentar,
    getKomentarById,
    createKomentar,
    updateKomentar,
    deleteKomentar
};
