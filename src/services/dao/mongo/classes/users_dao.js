import userModel from "../models/user_model.js";

export default class UsersService {
 get = (params) => {
  return userModel.find(params);
 };

 getBy = (params) => {
  return userModel.findOne(params);
 };

 mockUsers = async (params) => {
  try {
   if (!Array.isArray(params) || params.length === 0) {
    return [];
   };

   const result = await userModel.insertMany(params, { ordered: false });
   return result;
  } catch (error) {
   throw error;
  };
 };

 save = (doc) => {
  return userModel.create(doc);
 };

 addDocuments = (uid, document) => {
  return userModel.findByIdAndUpdate(
   uid,
   { $push: { documents: document } },
   { new: true }
  );
 };

 update = (id, doc) => {
  return userModel.findByIdAndUpdate(id, { $set: doc });
 };

 delete = (id) => {
  return userModel.findByIdAndDelete(id);
 };

 deleteUsers = () => {
  return userModel.deleteMany();
 };
};