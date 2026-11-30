// Controller adalah tempat kita menuliskan logika untuk mengambil, menyimpan, dan mencari data.

const Mahasiswa = require("../models/mahasiswa_model.js");
const getMahasiswa = async (req, res) => {
    try {
        const Mahasiswas = await Mahasiswa.find({});
        res.status(200).json(Mahasiswas);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const getMahasiswas = async (req, res) => {
    try {
        const { id } = req.params;
        const MahasiswaById = await Mahasiswa.findById(id);
        res.status(200).json(MahasiswaById);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

const getSignup = async (req, res) => {
    try {
        const { NIM } = req.params;
        const MahasiswaById = await Mahasiswa.findById(NIM);
        res.status(200).json(MahasiswaById);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const createMahasiswa = async (req, res) => {
    try {

        // return res.json(req.body);
        const Mahasiswas = await Mahasiswa.create(req.body);

        res.status(201).json(Mahasiswas);


    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const updateMahasiswa = async (req, res) => {
    try {
        const { id } = req.params;

        // return res.json(req.body);
        const Mahasiswas = await Mahasiswa.findByIdAndUpdate(id, req.body);
        if (!Mahasiswas) {
            return res.status(404).json({ message: 'Mahasiswa not found' });
        }
        //karena data sudah di update kita cek lagi 
        const updatedMahasiswa = await Mahasiswa.findById(id)

        res.status(201).json(updatedMahasiswa);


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
    deleteMahasiswa,
    getSignup
}