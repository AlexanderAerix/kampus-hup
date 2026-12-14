const mongoose = require("mongoose");
const { Dosen } = require("../models/Dosen_model");
const { Matkul } = require("../models/matkul_model");

const normalizeIds = (ids) => {
    if (ids === undefined || ids === null) return null;
    const values = Array.isArray(ids) ? ids : [ids];
    return [...new Set(values.map((id) => String(id)))];
};

const validateMatkulIds = async (ids) => {
    if (!ids || ids.length === 0) return null;
    if (!ids.every((id) => mongoose.Types.ObjectId.isValid(id))) {
        return { status: 400, message: "matkul_id tidak valid" };
    }

    const count = await Matkul.countDocuments({ _id: { $in: ids } });
    if (count !== ids.length) {
        return { status: 404, message: "Satu atau lebih mata kuliah tidak ditemukan" };
    }
    return null;
};

const getDosen = async (req, res) => {
    try {
        const dosens = await Dosen.find({})
            .populate("matkul_id", "topik sks")
            .lean();
        res.status(200).json(dosens);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const getDosens = async (req, res) => {
    try {
        const dosen = await Dosen.findById(req.params.id)
            .populate("matkul_id", "topik sks")
            .lean();
        res.status(200).json(dosen);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const createDosen = async (req, res) => {
    try {
        const matkulIds = normalizeIds(req.body.matkul_id) || [];
        const validationError = await validateMatkulIds(matkulIds);
        if (validationError) {
            return res.status(validationError.status).json({ message: validationError.message });
        }

        const dosen = await Dosen.create({
            ...req.body,
            matkul_id: matkulIds
        });

        if (matkulIds.length > 0) {
            await Matkul.updateMany(
                { _id: { $in: matkulIds } },
                { $addToSet: { dosenId: dosen._id } }
            );
        }

        const hasil = await Dosen.findById(dosen._id)
            .populate("matkul_id", "topik sks")
            .lean();
        res.status(201).json(hasil);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const updateDosen = async (req, res) => {
    try {
        const { id } = req.params;
        const dosenSebelumnya = await Dosen.findById(id);
        if (!dosenSebelumnya) {
            return res.status(404).json({ message: "Dosen not found" });
        }

        const matkulIds = normalizeIds(req.body.matkul_id);
        if (matkulIds !== null) {
            const validationError = await validateMatkulIds(matkulIds);
            if (validationError) {
                return res.status(validationError.status).json({ message: validationError.message });
            }
        }

        const update = { ...req.body };
        delete update._id;
        delete update.createdAt;
        delete update.updatedAt;
        delete update.matkul_id;

        if (Object.keys(update).length > 0) {
            await Dosen.findByIdAndUpdate(id, update, { runValidators: true });
        }

        if (matkulIds !== null) {
            const sebelumnya = dosenSebelumnya.matkul_id.map(String);
            const ditambah = matkulIds.filter((matkulId) => !sebelumnya.includes(matkulId));
            const dihapus = sebelumnya.filter((matkulId) => !matkulIds.includes(matkulId));

            if (ditambah.length > 0) {
                await Dosen.updateOne(
                    { _id: id },
                    { $addToSet: { matkul_id: { $each: ditambah } } }
                );
                await Matkul.updateMany(
                    { _id: { $in: ditambah } },
                    { $addToSet: { dosenId: id } }
                );
            }
            if (dihapus.length > 0) {
                await Dosen.updateOne(
                    { _id: id },
                    { $pull: { matkul_id: { $in: dihapus } } }
                );
                await Matkul.updateMany(
                    { _id: { $in: dihapus } },
                    { $pull: { dosenId: id } }
                );
            }
        }

        const hasil = await Dosen.findById(id)
            .populate("matkul_id", "topik sks")
            .lean();
        res.status(200).json(hasil);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const deleteDosen = async (req, res) => {
    try {
        const dosen = await Dosen.findByIdAndDelete(req.params.id);
        if (!dosen) {
            return res.status(404).json({ message: "Dosen not found" });
        }

        await Matkul.updateMany(
            { dosenId: dosen._id },
            { $pull: { dosenId: dosen._id } }
        );
        res.status(200).json({ message: "Dosen deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDosen,
    getDosens,
    createDosen,
    updateDosen,
    deleteDosen
};
