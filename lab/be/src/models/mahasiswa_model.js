// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");
const MahasiswaSchema = new mongoose.Schema({
name: {
type:String,
required: true,
},
semester: {
  type:Number,
  required: false,
},
ipk:{
  type:Number,
  required: false,
  default: 0.0,
}},
{
  timestamps: true,
}
);

const Mahasiswa = mongoose.model("Mahasiswa", MahasiswaSchema);
module.exports = Mahasiswa ;