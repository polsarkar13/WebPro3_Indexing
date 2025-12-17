require("dotenv").config();

const mongoose = require("mongoose");

const Databaseconnect = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("DB Connected");
  } catch (error) {
    console.log(errpr.message);
  }
};

module.exports =Databaseconnect