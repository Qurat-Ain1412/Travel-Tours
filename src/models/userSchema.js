const mongoose = require("mongoose");
const { Roles, RoleValues } = require("../enums/Role");

const UserSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: [true, "Enter your first name"],
    },
    lastName: {
        type: String,
        required: [true, "Enter your last name"],
    },
    userName: {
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
        enum: RoleValues,
        default: Roles.AGENT,
        required: true
    }
})

module.exports = mongoose.model("user", UserSchema);