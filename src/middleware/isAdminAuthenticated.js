const jwt = require("jsonwebtoken");
const { userRole } = require("../enums/userRole");

const JWT_SECRET = process.env.JWT_SECRET_KEY || "your_jwt_secret_key";

const isAdminAuthenticated = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  console.log("authHeader", authHeader);
  if (!token) return res.status(401).json({ error: "Access Denied!" });
  console.log("token", token);
  console.log("jwt secrete : ", JWT_SECRET);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      console.log("error : ", err);
      return res.status(401).json({ error: "Invalid Token" });
    }

    console.log("user", user);

    req.user = user;
    console.log("req.user in verify2: ", req.user);
    if (req.user.userRole !== userRole.ADMIN) {
      return res.status(401).json({ error: "User not Authenticated" });
    }
    next();
  });
};

module.exports = { isAdminAuthenticated };
