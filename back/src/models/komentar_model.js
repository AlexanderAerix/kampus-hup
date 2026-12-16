// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const KomentarSchema = new mongoose.Schema({
   forumId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Forum",
    required: true,
  },
   penulis : {
    type: String,
    required: false,
  },
  isi : {
    type: String,
    required: true,
   },
   likes : {
    type: Number,
    default: 0
   },
   dislike : {
    type: Number,
    default: 0
   }

},
    {
        timestamps: true,
    }
);

const Komentar = mongoose.model("Komentar", KomentarSchema);
module.exports = { Komentar };