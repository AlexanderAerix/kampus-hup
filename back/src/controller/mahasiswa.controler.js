const { Mahasiswa } = require("../models/mahasiswa_model");
const { Matkul } = require("../models/matkul_model");
const { KRS } = require("../models/KRS_model");
const mongoose = require("mongoose");

const normalizeIds = (ids) => {
    if (ids === undefined || ids === null) return null;
    const normalized = Array.isArray(ids) ? ids : [ids];
    return [...new Set(normalized.map((id) => String(id)))];
};

const hasValidObjectIds = (ids) =>
    ids.every((id) => mongoose.Types.ObjectId.isValid(id));

const getMahasiswa = async (req, res) => {
    try {
        const Mahasiswas = await Mahasiswa.find({})
            .populate("matkul", "topik sks")
            .populate("KRS_id", "Mahasiswa_id matkul_id")
            .lean();
        res.status(200).json(Mahasiswas);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const getMahasiswas = async (req, res) => {
    try {
        const { id } = req.params;
        const MahasiswaById = await Mahasiswa.findById(id)
            .populate("matkul", "topik sks mahasiswaId")
            .populate("KRS_id", "Mahasiswa_id matkul_id")
            .lean();
        res.status(200).json(MahasiswaById);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const createMahasiswa = async (req, res) => {
    try {
        const matkulIds = normalizeIds(req.body.matkul);
        if (matkulIds !== null && !hasValidObjectIds(matkulIds)) {
            return res.status(400).json({ message: "matkul tidak valid" });
        }

        if (matkulIds) {
            const matkulDitemukan = await Matkul.find({
                _id: { $in: matkulIds }
            }).select("_id");
            if (matkulDitemukan.length !== matkulIds.length) {
                return res.status(404).json({ message: "Satu atau lebih mata kuliah tidak ditemukan" });
            }
        }

        const mahasiswaData = { ...req.body, matkul: matkulIds || [] };
        delete mahasiswaData.KRS_id;
        const Mahasiswas = await Mahasiswa.create(mahasiswaData);
        if (matkulIds && matkulIds.length > 0) {
            await Matkul.updateMany(
                { _id: { $in: matkulIds } },
                { $addToSet: { mahasiswaId: Mahasiswas._id } }
            );
        }

        const hasil = await Mahasiswa.findById(Mahasiswas._id)
            .populate("matkul", "topik sks")
            .populate("KRS_id", "Mahasiswa_id matkul_id")
            .lean();
        res.status(201).json(hasil);


    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const updateMahasiswa = async (req, res) => {
    try {
        const { id } = req.params;
        const Mahasiswas = await Mahasiswa.findById(id);
        if (!Mahasiswas) {
            return res.status(404).json({ message: 'Mahasiswa not found' });
        }

        const matkulIds = normalizeIds(req.body.matkul);
        if (matkulIds !== null && !hasValidObjectIds(matkulIds)) {
            return res.status(400).json({ message: "matkul tidak valid" });
        }

        if (matkulIds !== null) {
            const matkulDitemukan = await Matkul.find({
                _id: { $in: matkulIds }
            }).select("_id");
            if (matkulDitemukan.length !== matkulIds.length) {
                return res.status(404).json({ message: "Satu atau lebih mata kuliah tidak ditemukan" });
            }
        }

        const update = { ...req.body };
        delete update._id;
        delete update.createdAt;
        delete update.updatedAt;
        delete update.KRS_id;
        delete update.matkul;
        if (Object.keys(update).length > 0) {
            await Mahasiswa.findByIdAndUpdate(id, update, { runValidators: true });
        }

        if (matkulIds !== null) {
            const lama = Mahasiswas.matkul.map((matkulId) => String(matkulId));
            const ditambah = matkulIds.filter((matkulId) => !lama.includes(matkulId));
            const dihapus = lama.filter((matkulId) => !matkulIds.includes(matkulId));

            if (ditambah.length > 0) {
                await Mahasiswa.updateOne(
                    { _id: id },
                    { $addToSet: { matkul: { $each: ditambah } } }
                );
                await Matkul.updateMany(
                    { _id: { $in: ditambah } },
                    { $addToSet: { mahasiswaId: id } }
                );
            }
            if (dihapus.length > 0) {
                await Mahasiswa.updateOne(
                    { _id: id },
                    { $pull: { matkul: { $in: dihapus } } }
                );
                await Matkul.updateMany(
                    { _id: { $in: dihapus } },
                    { $pull: { mahasiswaId: id } }
                );
            }
        }

        const updatedMahasiswa = await Mahasiswa.findById(id)
            .populate("matkul", "topik sks")
            .populate("KRS_id", "Mahasiswa_id matkul_id")
            .lean();
        res.status(200).json(updatedMahasiswa);


    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error ');
    }
}

const deleteMahasiswa = async (req, res) => {
    try {
        const { id } = req.params;
        const Mahasiswas = await Mahasiswa.findByIdAndDelete(id);
        if (!Mahasiswas) {
            return res.status(404).json({ message: 'Mahasiswa not found' });
        }

        await Matkul.updateMany(
            { mahasiswaId: id },
            { $pull: { mahasiswaId: id } }
        );
        await KRS.updateMany(
            { Mahasiswa_id: id },
            { $pull: { Mahasiswa_id: id } }
        );

        res.status(200).json({ message: 'Mahasiswa deleted successfully' });
    } catch (eror) {
        res.status(500).send('Internal Server Error ');
    }
}


module.exports = {
    getMahasiswa,
    getMahasiswas,
    createMahasiswa,
    updateMahasiswa,
    deleteMahasiswa


}