// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const DosenSchema = new mongoose.Schema({
 username:{
    type: String,
    required: true,
  },
  password: {
        type: String,
    required: true,
  },
  
  matkul_id:[

  {
   type: mongoose.Schema.Types.ObjectId,
      ref: "Matkul",
      required: false,
  }
],
  email: {
    type: String,
    required: false,
  },
  
},
  {
    timestamps: true,
  }
);

const Dosen = mongoose.model("Dosen", DosenSchema);
module.exports = {Dosen};