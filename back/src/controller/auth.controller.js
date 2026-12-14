
const { generateAccessToken } = require("../setup/jawat.js");
const { Mahasiswa } = require("../models/mahasiswa_model.js");
const { Admin } = require("../models/admin_model.js");

const findAccountByUsername = async (username) => {
  const accounts = await Promise.all([
    Mahasiswa.findOne({ username }),
    Admin.findOne({ username })
  ]);
  const matches = accounts
    .map((account, index) => ({
      account,
      Model: [Mahasiswa, Admin][index]
    }))
    .filter(({ account }) => account);

  if (matches.length > 1) {
    return { ambiguous: true };
  }
  return matches[0] || null;
};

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

    const accountMatch = await findAccountByUsername(username.trim());
    if (accountMatch?.ambiguous) {
      return res.status(409).json({
        error: "Username digunakan oleh lebih dari satu akun."
      });
    }
    if (!accountMatch) {
      return res.status(404).json({
        error: "Data tidak ditemukan!"
      });
    }

    const { account, Model } = accountMatch;

    // Periksa apakah akun sudah aktif
    if (account.isActive) {
      return res.status(400).json({
        error: "Akun sudah terdaftar!"
      });
    }

    const enabledAccount = await Model.findByIdAndUpdate(
      account._id,
      {
        password,
        isActive: true
      },
      { new: true, runValidators: true }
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

    const accountMatch = await findAccountByUsername(username.trim());
    if (accountMatch?.ambiguous) {
      return res.status(409).json({
        error: "Username digunakan oleh lebih dari satu akun."
      });
    }
    const isValid = accountMatch?.account;

    if (
      !isValid ||
      !["Mahasiswa", "Admin"].includes(isValid.status) ||
      typeof isValid.password !== "string"
    ) {
      return res.status(401).json({
        error: "Username atau password salah."
      });
    }

    if (password !== isValid.password) {
      return res.status(401).json({
        error: "Username atau password salah."
      });
    }

    const payload = {
      userId: isValid._id,
      username: isValid.username,
      status: isValid.status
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
