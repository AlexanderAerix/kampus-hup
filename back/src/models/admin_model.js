const mongoose = require("mongoose");

const Admin_Schema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: false,
  },
     isActive: {
      type: Boolean,
      required: false,
      default: false
    },
  status: {
    type: String,
    required: false,
    default: "Admin"
  }
});

const Admin = mongoose.model("Admin", Admin_Schema);

module.exports = { Admin };