// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const KRS_Schema = new mongoose.Schema({
  Mahasiswa_id: [{

    type: mongoose.Schema.Types.ObjectId,
    ref: "Mahasiswa",
    required: true,
  }
  ],
 matkul_id: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Matkul",
      required: true,
    },
  ],
  
});

const KRS = mongoose.model("KRS", KRS_Schema);

module.exports = { KRS };