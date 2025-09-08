const userSchema = require("../models/userSchema.js");
const { hashPassword } = require("../utils/hash.js");
const { Roles } = require("../enums/userRole.js");

const createAdminUser = async (payload) => {
  const { first_name, last_name, username, password } = payload;

  if (!first_name || !last_name || !username || !password) {
    throw new Error("Invalid Admin credentials!");
  }

  const existingAdmin = await userSchema.findOne({ username });
  if (existingAdmin) {
    throw new Error("Admin already exist!");
  }

  const hashedKey = await hashPassword(password);
  const newAdmin = new userSchema({
    first_name,
    last_name,
    username,
    password: hashedKey,
    role: Roles.ADMIN,
  });

  return await newAdmin.save();
};

const getUsersList = async () => {
  const users = await userSchema.find({ role: "agent" });
  return users;
};

const getUserById = async (userId) => {
  const users = await userSchema.findById(userId);
  return users;
};

module.exports = { createAdminUser, getUsersList, getUserById };
