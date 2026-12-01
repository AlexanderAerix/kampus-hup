// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");
const MahasiswaSchema = new mongoose.Schema({
name: {
type:String,
required: true,
},
password: {
  type: String,
  required: true,
},
semester: {
  type:Number,
  required: true,
},
NIM:{
  type:Number,
  required: true,
  default: 0.0,
},
status:{
    type:String,
    required: false,
    default: "non-admin",
},
ipk:{
  type:Number,
  required: false,
  default: 1.0,
}},

{
  timestamps: true,
});
const Mahasiswa = mongoose.model("Mahasiswa", MahasiswaSchema);
module.exports = { Mahasiswa };