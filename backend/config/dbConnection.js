const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.CONNECTION_STRING);
    console.log(
      "DB Connected ","\nHOST:",
      connect.connection.host, "\nDB Name:",
      connect.connection.name,"\n~~~~~~~~~~~~~~~~~~~~~"
    );
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

module.exports = connectDB;
