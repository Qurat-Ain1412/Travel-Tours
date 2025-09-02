require("dotenv").config();
const cors = require("cors");
const express = require("express");
const userRoute = require("./src/routes/userRoutes.js");
const adminRoute = require("./src/routes/adminRoutes.js");
const dbConnect = require("./src/config/dbconnect.js");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use('/user', userRoute);
app.use('/admin', adminRoute)

dbConnect.connectDb();
app.listen(port, () => {
    console.log(`App is running at ${port}`);
});


