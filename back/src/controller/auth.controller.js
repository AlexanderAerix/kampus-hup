
const { generateAccessToken } = require("../setup/jawat.js");
const { Mahasiswa } = require("../models/mahasiswa_model.js");


const register = async (req, res) => {
  try {
    const { password, username } = req.body;

    if (
      typeof username !== "string" ||
      !username.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        error: "Username dan password harus diisi!"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        error: "Password minimal harus 6 karakter!"
      });
    }

    // Cari data mahasiswa yang sudah terdaftar
    const isAccountExist = await Mahasiswa.findOne({
      username: username.trim(),
    });

    if (!isAccountExist) {
      return res.status(404).json({
        error: "Data mahasiswa tidak ditemukan!"
      });
    }

    // Periksa apakah akun sudah aktif
    if (isAccountExist.isActive) {
      return res.status(400).json({
        error: "Akun sudah terdaftar!"
      });
    }

    // Aktifkan akun mahasiswa
    const enabledAccount = await Mahasiswa.findByIdAndUpdate(
      isAccountExist._id,
      {
        password,
        isActive: true
      },
      { new: true }
    );

    if (!enabledAccount) {
      return res.status(500).json({
        error: "Akun tidak berhasil diaktifkan!"
      });
    }

    return res.status(201).json({
      message: "Registrasi berhasil! Silakan login."
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: error.message
    });
  }
};



const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (
      typeof username !== "string" ||
      !username.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        error: "Username dan password harus diisi!"
      });
    }

    const isValidMahasiswa = await Mahasiswa.findOne({
      username: username.trim()
    });

    if (!isValidMahasiswa || typeof isValidMahasiswa.password !== "string") {
      return res.status(401).json({
        error: "Username atau password salah."
      });
    }

    if (password !== isValidMahasiswa.password) {
      return res.status(401).json({
        error: "Username atau password salah."
      });
    }

    const payload = {
      userId: isValidMahasiswa._id,
      username: isValidMahasiswa.username,
      status: "mahasiswa"
    };

    const accessToken = generateAccessToken(payload);

    return res.status(200).json({
      message: `Berhasil login sebagai ${payload.status}!`,
      user: payload,
      token: accessToken
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Terjadi kesalahan server."
    });
  }
};



const logout = async (req, res) => {
  try {
    // Jika menggunakan access token yang dikirim
    // melalui JSON, hapus token dari penyimpanan frontend.

    return res.status(200).json({
      message: "Logout berhasil!"
    });

  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
};


module.exports = {
  login,
  register,
  logout
};
