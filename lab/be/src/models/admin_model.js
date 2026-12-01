// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const AdminSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password:{
    type: String,
    required: true, 
  },
  status: {
    type: String,
    required: true,
    default: "Admin"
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

const Mahasiswa = mongoose.model("Mahasiswa", AdminSchema);
module.exports = {Mahasiswa};