const { generateAccessToken} = (   require("../setup/jawat.js") );
const { Mahasiswa } = require("../models/mahasiswa_model.js");


const login = async (req, res) => {
  try {
    const { name, password } = req.body;

    if (!name || !password) {
      return res.status(400).json({
        error: "name or Password harus di isi!",
        user: null,
      });
    }
        const isValidMahasiswa = await Mahasiswa.findOne({ name, password });

    let payload = null;
    let userDoc = null;

    if (isValidMahasiswa) {
      payload = {
        userId: isValidMahasiswa._id,
        name: isValidMahasiswa.name,
        status: "mahasiswa",
      };
      userDoc = isValidMahasiswa;
    }
     if (!payload || !userDoc) {
      return res.status(401).json({
        error: "name atau password salah, atau akun belum aktif!",
        user: null,
      });
    }
    const accessToken = generateAccessToken(payload);

    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);   

 return res.json({
      message: `Berhasil login sebagai ${payload.status}!`,
      user: payload,token: accessToken,})

} catch (error) {
    console.error(error);
    res.status(500).json({ error: "Terjadi kesalahan server" });
  }
}
module.exports = {
  login,
};

