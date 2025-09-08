const mongoose = require("mongoose");
const { userRole, userRoleValues } = require("../enums/userRole");

const UserSchema = mongoose.Schema({
  first_name: {
    type: String,
    required: [true, "Enter your first name"],
  },
  last_name: {
    type: String,
    required: [true, "Enter your last name"],
  },
  username: {
    type: String,
    required: [true, "Enter your username"],
  },
  password: {
    type: String,
    required: [true, "Enter your password"],
    minLength: 6,
  },
  role: {
    type: String,
    enum: userRoleValues,
    default: userRole.AGENT,
    required: true,
  },
});

module.exports = mongoose.model("user", UserSchema);
