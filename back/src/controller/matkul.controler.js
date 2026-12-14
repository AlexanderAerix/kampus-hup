const { Matkul } = require("../models/matkul_model");
const { Mahasiswa } = require("../models/mahasiswa_model");
const { Dosen } = require("../models/Dosen_model");
const { KRS } = require("../models/KRS_model");
const mongoose = require("mongoose");

const normalizeIds = (ids) => {
    if (ids === undefined || ids === null) return null;
    const normalized = Array.isArray(ids) ? ids : [ids];
    return [...new Set(normalized.map((id) => String(id)))];
};

const hasValidObjectIds = (ids) =>
    ids.every((id) => mongoose.Types.ObjectId.isValid(id));

const getMatkul = async (req,res) => {
    try {
        const matkuls = await Matkul.find({})
            .populate("mahasiswaId", "username NIM")
            .populate("dosenId", "username email")
            .populate("KRS_id", "Mahasiswa_id matkul_id")
            .lean();
        res.status(200).json(matkuls);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const getMatkulById = async (req, res) => {
    try {
        const { id } = req.params;  
        const getMatkulById = await Matkul.findById(id)
            .populate("mahasiswaId", "username NIM")
            .populate("dosenId", "username email")
            .populate("KRS_id", "Mahasiswa_id matkul_id")
            .lean();
        res.status(200).json(getMatkulById);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

const createMatkul = async (req, res) => {
    try {
        const { matkulId, mahasiswaId } = req.body;

        if (matkulId) {
            const matkul = await Matkul.findById(matkulId);
            if (!matkul) {
                return res.status(404).json({ message: "Mata kuliah tidak ditemukan" });
            }

            const mahasiswaIds = normalizeIds(mahasiswaId);
            const dosenIds = normalizeIds(req.body.dosenId);
            if (
                (mahasiswaIds !== null && !hasValidObjectIds(mahasiswaIds)) ||
                (dosenIds !== null && !hasValidObjectIds(dosenIds))
            ) {
                return res.status(400).json({ message: "ID relasi tidak valid" });
            }

            if (mahasiswaIds?.length) {
                const count = await Mahasiswa.countDocuments({ _id: { $in: mahasiswaIds } });
                if (count !== mahasiswaIds.length) {
                    return res.status(404).json({ message: "Satu atau lebih mahasiswa tidak ditemukan" });
                }
            }
            if (dosenIds?.length) {
                const count = await Dosen.countDocuments({ _id: { $in: dosenIds } });
                if (count !== dosenIds.length) {
                    return res.status(404).json({ message: "Satu atau lebih dosen tidak ditemukan" });
                }
            }

            if (mahasiswaIds?.length) {
                await Matkul.updateOne(
                    { _id: matkulId },
                    { $addToSet: { mahasiswaId: { $each: mahasiswaIds } } }
                );
                await Mahasiswa.updateMany(
                    { _id: { $in: mahasiswaIds } },
                    { $addToSet: { matkul: matkulId } }
                );
            }
            if (dosenIds?.length) {
                await Matkul.updateOne(
                    { _id: matkulId },
                    { $addToSet: { dosenId: { $each: dosenIds } } }
                );
                await Dosen.updateMany(
                    { _id: { $in: dosenIds } },
                    { $addToSet: { matkul_id: matkulId } }
                );
            }

            const hasil = await Matkul.findById(matkulId)
                .populate("mahasiswaId", "username NIM")
                .populate("dosenId", "username email")
                .populate("KRS_id", "Mahasiswa_id matkul_id")
                .lean();
            return res.status(200).json(hasil);
        }

        const mahasiswaIds = normalizeIds(mahasiswaId);
        if (mahasiswaIds !== null && !hasValidObjectIds(mahasiswaIds)) {
            return res.status(400).json({ message: "mahasiswaId tidak valid" });
        }
        const dosenIds = normalizeIds(req.body.dosenId) || [];
        if (!hasValidObjectIds(dosenIds)) {
            return res.status(400).json({ message: "dosenId tidak valid" });
        }

        if (mahasiswaIds?.length) {
            const count = await Mahasiswa.countDocuments({ _id: { $in: mahasiswaIds } });
            if (count !== mahasiswaIds.length) {
                return res.status(404).json({ message: "Satu atau lebih mahasiswa tidak ditemukan" });
            }
        }
        if (dosenIds.length) {
            const count = await Dosen.countDocuments({ _id: { $in: dosenIds } });
            if (count !== dosenIds.length) {
                return res.status(404).json({ message: "Satu atau lebih dosen tidak ditemukan" });
            }
        }

        const matkul = await Matkul.create({
            topik: req.body.topik,
            sks: req.body.sks,
            mahasiswaId: mahasiswaIds || [],
            dosenId: dosenIds
        });

        if (mahasiswaIds?.length) {
            await Mahasiswa.updateMany(
                { _id: { $in: mahasiswaIds } },
                { $addToSet: { matkul: matkul._id } }
            );
        }
        if (dosenIds.length) {
            await Dosen.updateMany(
                { _id: { $in: dosenIds } },
                { $addToSet: { matkul_id: matkul._id } }
            );
        }

        const hasil = await Matkul.findById(matkul._id)
            .populate("mahasiswaId", "username NIM")
            .populate("dosenId", "username email")
            .populate("KRS_id", "Mahasiswa_id matkul_id")
            .lean();
        res.status(201).json(hasil);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateMatkul = async (req, res) => {
    try {
        const { id } = req.params;
        const matkulSebelumnya = await Matkul.findById(id);
        if (!matkulSebelumnya) {
            return res.status(404).json({ message: 'Matkul not found' });
        }

        const mahasiswaIds = normalizeIds(req.body.mahasiswaId);
        if (mahasiswaIds !== null && !hasValidObjectIds(mahasiswaIds)) {
            return res.status(400).json({ message: "mahasiswaId tidak valid" });
        }
        const dosenIds = normalizeIds(req.body.dosenId);
        if (dosenIds !== null && !hasValidObjectIds(dosenIds)) {
            return res.status(400).json({ message: "dosenId tidak valid" });
        }

        const update = { ...req.body };
        delete update._id;
        delete update.createdAt;
        delete update.updatedAt;
        delete update.mahasiswaId;
        delete update.dosenId;
        delete update.KRS_id;

        if (mahasiswaIds !== null) {
            const count = await Mahasiswa.countDocuments({ _id: { $in: mahasiswaIds } });
            if (count !== mahasiswaIds.length) {
                return res.status(404).json({ message: "Satu atau lebih mahasiswa tidak ditemukan" });
            }
        }
        if (dosenIds !== null) {
            const count = await Dosen.countDocuments({ _id: { $in: dosenIds } });
            if (count !== dosenIds.length) {
                return res.status(404).json({ message: "Satu atau lebih dosen tidak ditemukan" });
            }
        }

        if (Object.keys(update).length > 0) {
            await Matkul.findByIdAndUpdate(id, update, { runValidators: true });
        }

        if (mahasiswaIds !== null) {
            const lama = (matkulSebelumnya.mahasiswaId || []).map(String);
            const ditambah = mahasiswaIds.filter((studentId) => !lama.includes(studentId));
            const dihapus = lama.filter((studentId) => !mahasiswaIds.includes(studentId));

            if (ditambah.length > 0) {
                await Matkul.updateOne(
                    { _id: id },
                    { $addToSet: { mahasiswaId: { $each: ditambah } } }
                );
                await Mahasiswa.updateMany(
                    { _id: { $in: ditambah } },
                    { $addToSet: { matkul: id } }
                );
            }
            if (dihapus.length > 0) {
                await Matkul.updateOne(
                    { _id: id },
                    { $pull: { mahasiswaId: { $in: dihapus } } }
                );
                await Mahasiswa.updateMany(
                    { _id: { $in: dihapus } },
                    { $pull: { matkul: id } }
                );
            }

        }
        if (dosenIds !== null) {
            const sebelumnya = (matkulSebelumnya.dosenId || []).map(String);
            const ditambah = dosenIds.filter((dosenId) => !sebelumnya.includes(dosenId));
            const dihapus = sebelumnya.filter((dosenId) => !dosenIds.includes(dosenId));

            if (ditambah.length > 0) {
                await Matkul.updateOne(
                    { _id: id },
                    { $addToSet: { dosenId: { $each: ditambah } } }
                );
                await Dosen.updateMany(
                    { _id: { $in: ditambah } },
                    { $addToSet: { matkul_id: id } }
                );
            }
            if (dihapus.length > 0) {
                await Matkul.updateOne(
                    { _id: id },
                    { $pull: { dosenId: { $in: dihapus } } }
                );
                await Dosen.updateMany(
                    { _id: { $in: dihapus } },
                    { $pull: { matkul_id: id } }
                );
            }
        }

        const hasil = await Matkul.findById(id)
            .populate("mahasiswaId", "username NIM")
            .populate("dosenId", "username email")
            .populate("KRS_id", "Mahasiswa_id matkul_id")
            .lean();
        res.status(200).json(hasil);


    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error ');
    }
}

const deleteMatkul = async (req, res) => {
    try {
        const { id } = req.params;
        const Matkuls = await Matkul.findByIdAndDelete(id);
        if (!Matkuls) {
            return res.status(404).json({ message: 'Matkul not found' });
        }

        await Mahasiswa.updateMany(
            { matkul: id },
            { $pull: { matkul: id } }
        );
        await Dosen.updateMany(
            { matkul_id: id },
            { $pull: { matkul_id: id } }
        );
        await KRS.updateMany(
            { matkul_id: id },
            { $pull: { matkul_id: id } }
        );

        res.status(200).json({ message: 'Matkul deleted successfully' });
    } catch (error) {
        res.status(500).send('Internal Server Error ');
    }
}
module.exports = {
    getMatkul,
    getMatkulById,
    createMatkul,
    updateMatkul,
    deleteMatkul


}
