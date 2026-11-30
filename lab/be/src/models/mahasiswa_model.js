// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const MahasiswaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  semester: {
    type: Number,
    required: false,
  },
  NIM: {
    type: Number,
    required: true,
    unique: true,

  },
  status: {
    type: String,
    required: false,
    default: "Mahasiswa"
  },
  ipk: {
    type: Number,
    required: false,
    default: 0.0,
  },
  password:{
    type: String,
    required: true, 

  }
},
  {
    timestamps: true,
  }
);

const Mahasiswa = mongoose.model("Mahasiswa", MahasiswaSchema);
module.exports = {Mahasiswa};