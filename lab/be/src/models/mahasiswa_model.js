// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const MahasiswaSchema = new mongoose.Schema({
  name: {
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
  semester: {
    type: Number,
    required: false,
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
  }
},
  {
    timestamps: true,
  }
);

const Mahasiswa = mongoose.model("Mahasiswa", MahasiswaSchema);
module.exports = {Mahasiswa};