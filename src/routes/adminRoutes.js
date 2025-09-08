const express = require("express");
const adminController = require("../controllers/adminController.js");
const {
  isAdminAuthenticated,
} = require("../middleware/isAdminAuthenticated.js");

const adminRouter = express.Router();
adminRouter.post("/register", adminController.adminRegister);
adminRouter.get(
  "/get/users",
  isAdminAuthenticated,
  adminController.getUsersList
);
adminRouter.get(
  "/get/user/:id",
  isAdminAuthenticated,
  adminController.getUserById
);
adminRouter.post("/add-agent", isAdminAuthenticated, adminController.addAgent);
adminRouter.put(
  "/update-agent/:id",
  isAdminAuthenticated,
  adminController.updateAgent
);

module.exports = adminRouter;
