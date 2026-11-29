const mongoose = require("mongoose");

require("dotenv").config();

const dbConnect = () => {
  mongoose
    .connect(process.env.DATABASE_URL || "mongodb://localhost:27017/mindspire", {})
    .then(() => console.log("DB Connected Successfully"))
    .catch((error) => {
      console.log("⚠️ Issue in DB Connection:", error.message);
      console.log("💡 Note: Please set a valid DATABASE_URL in Backend/.env (e.g. MongoDB Atlas connection string)");
    });
};

module.exports = dbConnect;
