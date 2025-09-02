const bcrypt = require("bcryptjs");

const hashPassword = async (password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return hashedPassword;
}

const comparePassword = async (pass1, pass2) => {
    const result = await bcrypt.compare(pass1, pass2);
    return result;
}

module.exports = {hashPassword, comparePassword};