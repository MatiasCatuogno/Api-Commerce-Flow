import mongoose from "mongoose";

const collection = "users";

const schema = new mongoose.Schema({
 first_name: String,
 last_name: String,
 age: Number,
 email: {
  type: String,
  unique: true,
 },
 password: String,
 loggedby: String,
 role: {
  type: String,
  default: "public",
  enum: ["", "public", "admin"],
 },
 cart: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "carts",
 },
});

const userModel = mongoose.model(collection, schema);

export default userModel;