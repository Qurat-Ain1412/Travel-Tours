const express = require("express");
const adminController = require("../controllers/adminController.js");

const adminRouter = express.Router();
adminRouter.post("/register", adminController.adminRegister);
adminRouter.get("/get/users", adminController.getUsersList);
adminRouter.post("/add-agent", adminController.addAgent);
adminRouter.put("/update-agent/:id", adminController.updateAgent);

module.exports = adminRouter;