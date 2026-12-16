const mongoose = require("mongoose");
const { Forum } = require("../models/forum_model");
const { Komentar } = require("../models/komentar_model");

const getForum = async (req, res) => {
    try {
        const forums = await Forum.find({})
            .populate("komentar")
            .sort({ createdAt: -1 })
            .lean();
        return res.status(200).json(forums);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Gagal mengambil forum." });
    }
};

const getForumById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "ID Forum tidak valid." });
        }

        const forum = await Forum.findById(req.params.id)
            .populate("komentar")
            .lean();
        if (!forum) {
            return res.status(404).json({ message: "Forum tidak ditemukan." });
        }
        return res.status(200).json(forum);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Gagal mengambil forum." });
    }
};

const createForum = async (req, res) => {
    try {
        if (typeof req.user?.username !== "string" || !req.user.username.trim()) {
            return res.status(401).json({ message: "Username pada token tidak valid." });
        }

        const forum = await Forum.create({
            penulis: req.user.username,
            isi: req.body.isi
        });
        return res.status(201).json(forum);
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error(error);
        return res.status(500).json({ message: "Gagal membuat forum." });
    }
};

const updateForum = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "ID Forum tidak valid." });
        }

        const updates = {};
        for (const field of ["isi", "likes", "dislike"]) {
            if (Object.hasOwn(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        const forum = await Forum.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        )
            .populate("komentar")
            .lean();

        if (!forum) {
            return res.status(404).json({ message: "Forum tidak ditemukan." });
        }
        return res.status(200).json(forum);
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error(error);
        return res.status(500).json({ message: "Gagal memperbarui forum." });
    }
};

const deleteForum = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "ID Forum tidak valid." });
        }

        const forum = await Forum.findByIdAndDelete(req.params.id);
        if (!forum) {
            return res.status(404).json({ message: "Forum tidak ditemukan." });
        }

        await Komentar.deleteMany({
            $or: [
                { _id: { $in: forum.komentar } },
                { forumId: forum._id }
            ]
        });
        return res.status(200).json({ message: "Forum dan komentarnya berhasil dihapus." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Gagal menghapus forum." });
    }
};

module.exports = {
    getForum,
    getForumById,
    createForum,
    updateForum,
    deleteForum
};
