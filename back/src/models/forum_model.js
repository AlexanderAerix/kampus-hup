// lab/be/src/models/mahasiswa_model.js
const mongoose = require("mongoose");

const ForumSchema = new mongoose.Schema({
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
   },
   komentar : [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Komentar",
        required: false,
    }
   ]

},
    {
        timestamps: true,
    }
);

const Forum = mongoose.model("Forum", ForumSchema);
module.exports = { Forum };