const mongoose = require("mongoose");

async function connectToDatabase() {
  try {
    await mongoose.connect(
      `mongodb+srv://${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@cluster0.1rosvqj.mongodb.net/?appName=Cluster0`
    );

    console.log("Mongoose conectado com sucesso!");
  } catch (error) {
    console.error("Erro ao conectar com Mongoose:", error);
  }
}

module.exports = connectToDatabase;
