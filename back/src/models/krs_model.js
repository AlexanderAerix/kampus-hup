// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const KRS_Schema = new mongoose.Schema({
  mahasiswaId: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mahasiswa",
      required: true,
    }
  ],
  dosen :{
    type: string,
    required: true,
  },
semester: {
    type: Number,
    required: false,
  },
  
},
  {
    timestamps: true,
  }
);

const KRS = mongoose.model("KRS", KRS_Schema);
module.exports = {KRS};