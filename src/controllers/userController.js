
const userService = require ("../services/userService.js");
const { hashPassword } = require("../utils/hash.js");

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key"; 

const register = async (req, res) => {
     try {
           const user = await  userService.createUser(req.body);
           return res.status(201).json({ message: "User created successfully",  user });
       } catch (error) {
           console.log("Error in userController (register)",error);
           res.status(500).json({ message: error.message || "Error occured" });
       }
}

const login = async (req, res) => {
    try {
        const user = await userService.loginUser(req.body);
        return res.status(201).json({ message: "User loggedIn successfully",  user });
    } catch (error) {
        console.log("Error in userController (login)",error);
        res.status(500).json({ message: error.message || "Error occured" });
    }
}

const userUpdate = async (req, res) => {
    try {

        const newPassword = hashPassword(req.body.password);
        const updatedData = {
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            userName: req.body.userName,
            password: newPassword
        }

        const updateUser = await userService.updateUser(req.params.id, updatedData);
        return res.status(200).json(updateUser);

    } catch (error) {
        throw new Error("Error occurr while updation in UserController (userUpdate)", error)
    }
}

module.exports = {register, login, userUpdate};
