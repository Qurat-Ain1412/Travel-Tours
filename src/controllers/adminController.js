const adminService = require("../services/adminService.js");
const userService = require("../services/userService.js");
const { hashPassword } = require("../utils/hash.js");
const adminRegister = async (req, res) => {
  try {
    const user = await adminService.createAdminUser(req.body);
    return res
      .status(201)
      .json({ message: "Admin created successfully", user });
  } catch (error) {
    console.log("Error in adminController (adminRegister)", error);
    res.status(500).json({ message: error.message || "Error occured" });
  }
};

const getUsersList = async (req, res) => {
  try {
    const userList = await adminService.getUsersList();
    console.log("User list had been fetched successfully!", userList);
    return res.status(201).json(userList);
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await adminService.getUserById(req.params.id);
    console.log("User list had been fetched successfully!", user);
    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

const addAgent = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);

    return res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    console.log("Error in userController (register)", error);
    res.status(500).json({ message: error.message || "Error occured" });
  }
};

const updateAgent = async (req, res) => {
  console.log("id:", req.params.id, req.body.password);
  try {
    const newPassword = await hashPassword(req.body.password);
    const updatedData = {
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      username: req.body.username,
      password: newPassword,
    };

    const user = await userService.updateUser(req.params.id, updatedData);
    return res.status(200).json(user);
  } catch (error) {
    throw new Error(
      "Error occurr while updation in AdminController (updateAgent)",
      error
    );
  }
};

module.exports = {
  adminRegister,
  getUsersList,
  addAgent,
  updateAgent,
  getUserById,
};
