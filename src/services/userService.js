const userSchema = require("../models/userSchema.js");
const jwt = require("jsonwebtoken");
const { hashPassword, comparePassword } = require("../utils/hash.js");

const createUser = async (payload) => {
  const { first_name, last_name, username, password } = payload;

  if (!first_name || !last_name || !username || !password) {
    throw new Error("User creation failed. All fields are requierd");
  }

  const existingUser = await userSchema.findOne({ username });

  if (existingUser) {
    throw new Error("User Already exists");
  }

  const hashedPassword = await hashPassword(password);
  console.log("password hashed!");

  const newUser = new userSchema({
    first_name,
    last_name,
    username,
    password: hashedPassword,
  });
  return await newUser.save();
};

const loginUser = async (payload) => {
  const { username, password } = payload;

  if (!username || !password) {
    throw new Error("Fields are required!");
  }

  const user = await userSchema.findOne({ username });
  console.log("user check ", user);
  if (!user) {
    throw new Error("user not found");
  }
  const isMatched = await comparePassword(password, user.password);
  if (isMatched) {
    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        userRole: user.role,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "1h",
      }
    );

    return { token, user };
  } else {
    return null;
  }
};

const updateUser = async (userId, newData) => {
  const updatedUser = await userSchema.findByIdAndUpdate(userId, newData, {
    new: true,
    runValidators: true,
  });

  if (!updatedUser) {
    console.log("Update failed!");
    throw new Error(
      "User not found! Error occurred in UserService (updateUser)"
    );
  }

  console.log("Updated User:", updatedUser);
  return updatedUser;
};

module.exports = { createUser, loginUser, updateUser };
