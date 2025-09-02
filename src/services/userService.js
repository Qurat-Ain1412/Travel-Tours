const userSchema = require("../models/userSchema.js");
const jwt = require("jsonwebtoken");
const {hashPassword, comparePassword} = require("../utils/hash.js");

const createUser = async (payload) => {
       
        const {firstName, lastName, userName, password} = payload;
            
        if (!firstName || !lastName || !userName || !password) {
            throw new Error("User creation failed. All fields are requierd")
        }

        const existingUser = await userSchema.findOne({userName});
       
        if(existingUser){
             throw new Error("User Already exists")
        }
 
        const hashedPassword =await hashPassword(password);
        console.log("password hashed!");

        const newUser = new userSchema({
            firstName, 
            lastName, 
            userName, 
            password: hashedPassword, 
        });
      return  await newUser.save();

    
}

const loginUser = async (payload) => {

    const { userName, password } = payload;

    if(!userName || !password) {
        throw new Error("Invalid credentials!");
    }

    const user = await userSchema.findOne({userName});
    if(!user) {
        return null;
    }
    const isMatched = await comparePassword(password, user.password);
    if(isMatched) 
    {
        const token = jwt.sign({
            id: user.id,
            userName: user.userName
        }, 
        "mySecretToken",
        {
            expiresIn: "1h"
        })

        return {token, user};
    }else{
        return null;
    }

}

const updateUser = async (userId, newData) => {
    const updatedUser = await userSchema.findByIdAndUpdate(userId, newData, {
        new: true, 
        runValidators: true
    });

    if(!updatedUser) {
        console.log("Update failed!");
        throw new Error("User not found! Error occurred in UserService (updateUser)");
    }

    console.log("Updated User:", updatedUser); 
    return updatedUser;
}

module.exports = {createUser, loginUser, updateUser} ;
