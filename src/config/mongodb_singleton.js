import mongoose from "mongoose";
import config from "./config.js";

export default class MongoSingleton {
 static #instance

 static async getInstance() {
  if (!this.#instance) {
   this.#instance = new MongoSingleton();
   await this.#instance.#connectMongoDB();
  };

  return this.#instance;
 };

 #connectMongoDB = async () => {
  if (!config.databaseUrl) {
   throw new Error("La URL de conexión a MongoDB no está definida. Verifica tu archivo .env.");
  };

  await mongoose.connect(config.databaseUrl);
 };
};