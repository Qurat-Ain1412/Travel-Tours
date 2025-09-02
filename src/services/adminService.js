const userSchema = require("../models/userSchema.js");
const {hashPassword} = require("../utils/hash.js");
const { Roles } = require("../enums/Role.js");

const createAdminUser = async (payload)=>{

    const {firstName, lastName, userName, password} = payload;

    if(!firstName || !lastName || !userName || !password) {
        throw new Error("Invalid Admin credentials!");
    }

    const existingAdmin = await userSchema.findOne({userName}); 
    if(existingAdmin){
        throw new Error("Admin already exist!");
    }

    const hashedKey = await hashPassword(password);
    const newAdmin = new userSchema({
        firstName, 
        lastName, 
        userName, 
        password: hashedKey, 
        role: Roles.ADMIN
    });

    return await newAdmin.save();
}

const getUsersList = async () => {
    const users = await userSchema.find({});
    return users; 
}

module.exports = {createAdminUser, getUsersList}