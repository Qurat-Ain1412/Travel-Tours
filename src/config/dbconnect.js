const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const mongo_Uri = process.env.MONGO_URI;

if(!mongo_Uri) {
    console.log("Mongo uri not found from .env!");
}

const connectDb = async () => {
    try {
        await mongoose.connect(mongo_Uri);
        console.log("MongoDb Connected Successfully!");
    } catch (error) {
        console.log("MongoDb Connection Failed!", error);
    }
};

module.exports = { connectDb };