const mongoose = require("mongoose");
const { KRS } = require("../models/KRS_model");
const { Mahasiswa } = require("../models/mahasiswa_model");
const { Matkul } = require("../models/matkul_model");

const normalizeIds = (ids) => {
    if (ids === undefined || ids === null) return null;
    const values = Array.isArray(ids) ? ids : [ids];
    return [...new Set(values.map((id) => String(id)))];
};

const validateIds = async (ids, Model, fieldName, label) => {
    if (!ids || ids.length === 0) return null;
    if (!ids.every((id) => mongoose.Types.ObjectId.isValid(id))) {
        return { status: 400, message: `${fieldName} tidak valid` };
    }

    const count = await Model.countDocuments({ _id: { $in: ids } });
    if (count !== ids.length) {
        return { status: 404, message: `Satu atau lebih ${label} tidak ditemukan` };
    }
    return null;
};

const populateKRS = (query) =>
    query
        .populate("Mahasiswa_id", "username name NIM")
        .populate("matkul_id", "topik sks");

const syncChangedIds = async (
    Model,
    relationField,
    krsField,
    krsId,
    previousIds,
    nextIds
) => {
    const previous = previousIds.map(String);
    const added = nextIds.filter((recordId) => !previous.includes(recordId));
    const removed = previous.filter((recordId) => !nextIds.includes(recordId));

    if (added.length > 0) {
        await KRS.updateOne(
            { _id: krsId },
            { $addToSet: { [krsField]: { $each: added } } }
        );
        await Model.updateMany(
            { _id: { $in: added } },
            { $addToSet: { [relationField]: krsId } }
        );
    }
    if (removed.length > 0) {
        await KRS.updateOne(
            { _id: krsId },
            { $pull: { [krsField]: { $in: removed } } }
        );
        await Model.updateMany(
            { _id: { $in: removed } },
            { $pull: { [relationField]: krsId } }
        );
    }
};

const getKRS = async (req, res) => {
    try {
        const krsList = await populateKRS(KRS.find({})).lean();
        res.status(200).json(krsList);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const getKRSs = async (req, res) => {
    try {
        const krs = await populateKRS(KRS.findById(req.params.id)).lean();
        res.status(200).json(krs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const createKRS = async (req, res) => {
    try {
        const mahasiswaIds = normalizeIds(req.body.Mahasiswa_id) || [];
        const matkulIds = normalizeIds(req.body.matkul_id) || [];

        const mahasiswaError = await validateIds(
            mahasiswaIds, Mahasiswa, "Mahasiswa_id", "mahasiswa"
        );
        if (mahasiswaError) {
            return res.status(mahasiswaError.status).json({ message: mahasiswaError.message });
        }
        const matkulError = await validateIds(
            matkulIds, Matkul, "matkul_id", "mata kuliah"
        );
        if (matkulError) {
            return res.status(matkulError.status).json({ message: matkulError.message });
        }

        const krs = await KRS.create({
            ...req.body,
            Mahasiswa_id: mahasiswaIds,
            matkul_id: matkulIds
        });

        if (mahasiswaIds.length > 0) {
            await Mahasiswa.updateMany(
                { _id: { $in: mahasiswaIds } },
                { $addToSet: { KRS_id: krs._id } }
            );
        }
        if (matkulIds.length > 0) {
            await Matkul.updateMany(
                { _id: { $in: matkulIds } },
                { $addToSet: { KRS_id: krs._id } }
            );
        }

        const hasil = await populateKRS(KRS.findById(krs._id)).lean();
        res.status(201).json(hasil);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const updateKRS = async (req, res) => {
    try {
        const { id } = req.params;
        const krsSebelumnya = await KRS.findById(id);
        if (!krsSebelumnya) {
            return res.status(404).json({ message: "KRS not found" });
        }

        const mahasiswaIds = normalizeIds(req.body.Mahasiswa_id);
        const matkulIds = normalizeIds(req.body.matkul_id);
        if (mahasiswaIds !== null) {
            const mahasiswaError = await validateIds(
                mahasiswaIds, Mahasiswa, "Mahasiswa_id", "mahasiswa"
            );
            if (mahasiswaError) {
                return res.status(mahasiswaError.status).json({ message: mahasiswaError.message });
            }
        }
        if (matkulIds !== null) {
            const matkulError = await validateIds(
                matkulIds, Matkul, "matkul_id", "mata kuliah"
            );
            if (matkulError) {
                return res.status(matkulError.status).json({ message: matkulError.message });
            }
        }

        const update = { ...req.body };
        delete update._id;
        delete update.createdAt;
        delete update.updatedAt;
        delete update.Mahasiswa_id;
        delete update.matkul_id;

        if (Object.keys(update).length > 0) {
            await KRS.findByIdAndUpdate(id, update, { runValidators: true });
        }

        if (mahasiswaIds !== null) {
            await syncChangedIds(
                Mahasiswa, "KRS_id", "Mahasiswa_id", id,
                krsSebelumnya.Mahasiswa_id, mahasiswaIds
            );
        }
        if (matkulIds !== null) {
            await syncChangedIds(
                Matkul, "KRS_id", "matkul_id", id,
                krsSebelumnya.matkul_id, matkulIds
            );
        }

        const hasil = await populateKRS(KRS.findById(id)).lean();
        res.status(200).json(hasil);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const deleteKRS = async (req, res) => {
    try {
        const krs = await KRS.findByIdAndDelete(req.params.id);
        if (!krs) {
            return res.status(404).json({ message: "KRS not found" });
        }

        await Mahasiswa.updateMany(
            { KRS_id: krs._id },
            { $pull: { KRS_id: krs._id } }
        );
        await Matkul.updateMany(
            { KRS_id: krs._id },
            { $pull: { KRS_id: krs._id } }
        );
        res.status(200).json({ message: "KRS deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getKRS,
    getKRSs,
    createKRS,
    updateKRS,
    deleteKRS
};
