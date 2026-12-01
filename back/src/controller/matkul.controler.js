const { Matkul } = require("../models/matkul_model");


const getMatkul = async (req,res) => {
    try {
        const matkuls = await Matkul.find({}).populate("mahasiswaId","name NIM",);
        
        res.status(200).json(matkuls);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}


const getMatkulById = async (req, res) => {
    try {
        const { id } = req.params;  
        const getMatkulById = await Matkul.findById((id));
        res.status(200).json(getMatkulById);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

const createMatkul = async (req, res) => {
    try {

        // return res.json(req.body);
        const Matkuls = await Matkul.create(req.body);

        res.status(201).json(Matkuls);


    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}

const updateMatkul = async (req, res) => {
    try {
        const { id } = req.params;

        // return res.json(req.body);
        const Matkuls = await Matkul.findByIdAndUpdate(id, req.body);
        if (!Matkuls) {
            return res.status(404).json({ message: 'Matkul not found' });
        }
        //karena data sudah di update kita cek lagi 
        const updatedMatkul = await Matkul.findById(id)

        res.status(201).json(updatedMatkul);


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
