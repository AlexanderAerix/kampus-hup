
const { Admin } = require("../models/admin_model.js");

const getAdmin = async (req, res) => {
    try {
        const Admins = await Admin.find({});
        res.status(200).json(Admins);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const getAdmins = async (req, res) => {
    try {
        const { id } = req.params;
        const AdminById = await Admin.findById((id));
        res.status(200).json(AdminById);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const createAdmin = async (req, res) => {
    try {

        // return res.json(req.body);
        const Admins = await Admin.create(req.body);
        res.status(201).json(Admins);


    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
}
const updateAdmin = async (req, res) => {
    try {
        const { id } = req.params;

        // return res.json(req.body);
        const Admins = await Admin.findByIdAndUpdate(id, req.body);
        if (!Admins) {
            return res.status(404).json({ message: 'Admin not found' });
        }
        //karena data sudah di update kita cek lagi 
        const updatedAdmin = await Admin.findById(id)

        res.status(201).json(updatedAdmin);


    } catch (error) {
        console.error(error);
        res.status(500).send('Internal Server Error ');
    }
}

const deleteAdmin = async (req, res) => {
    try {
        const { id } = req.params;
        const Admins = await Admin.findByIdAndDelete(id);
        if (!Admins) {
            return res.status(404).json({ message: 'Admin not found' });
        }

        res.status(200).json({ message: 'Admin deleted successfully' });
    } catch (eror) {
        res.status(500).send('Internal Server Error ');
    }
}
    

module.exports = {
    getAdmin,
    getAdmins,
    createAdmin,
    updateAdmin,
    deleteAdmin


}