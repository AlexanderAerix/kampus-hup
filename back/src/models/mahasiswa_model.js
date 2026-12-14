// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const MahasiswaSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  NIM: {
    type: Number,
    required: true,
    unique: true,
  },
  password:{
    type: String,
    required: true,
  },
  matkul: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Matkul",
      required: true,
    }
  ],
  KRS_id: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "KRS",
      required: false,
    }
  ],
  semester: {
    type: Number,
    required: false,
  },
  status: {
    type: String,
    required: false,
    default: "Mahasiswa"
  },
  isActive: {
    type: Boolean,
    required: false,
    default: false
  },
  ipk: {
    type: Number,
    required: false,
    default: 0.0,
  }
},
  {
    timestamps: true,
  }
);

const Mahasiswa = mongoose.model("Mahasiswa", MahasiswaSchema);
module.exports = {Mahasiswa};