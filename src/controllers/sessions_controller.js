import { CustomError } from "../errors/CustomError.js";
import { errorDictionary } from "../errors/errorDictionary.js";
import userModel from "../services/dao/mongo/models/user_model.js";
import CurrentDto from "../services/dto/current_dto.js";
import { generateJWToken, isValidPassword } from "../utils/utils.js";

export const github = async (req, res, next) => {
 try {
  req.logger.info("Usuario autenticado con GitHub");
  res.status(200).send({ status: "Success", message: "Login exitoso" })
 } catch (error) {
  next(error);
 };
};

export const githubCallback = async (req, res, next) => {
 try {
  const user = await userModel.findById(req.user._id).populate({
   path: "cart",
   populate: {
    path: "products.product",
    model: "products"
   }
  });

  const tokenUser = {
   name: `${user.first_name} ${user.last_name}`,
   email: user.email,
   age: user.age,
   role: user.role,
   loggedby: "Github",
   isAdmin: user.role === "admin",
   cart: user.cart,
  };

  const access_token = generateJWToken(tokenUser);

  res.cookie("jwtCookieToken", access_token, {
   maxAge: 60 * 60 * 24 * 7 * 1000,
   httpOnly: true,
  });

  req.logger.info("Usuario autenticado con GitHub");
  res.redirect("/users");
 } catch (error) {
  next(error);
 };
};

export const register = async (req, res, next) => {
 try {
  req.logger.info("Registro de nuevo usuario creado con exito");
  res.status(201).send({ status: "success", message: "Usuario creado con exito." });
 } catch (error) {
  next(error);
 };
};

export const login = async (req, res, next) => {
 try {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email: email }).populate({
   path: "cart",
   populate: {
    path: "products.product",
    model: "products",
   },
  });

  if(!user) {
   throw new CustomError("USER_NOT_FOUND", errorDictionary.USER_NOT_FOUND);
  };

  if(!isValidPassword(user, password)) {
   throw new CustomError("INVALID_CREDENTIALS", errorDictionary.INVALID_CREDENTIALS);
  };

  const tokenUser = {
   name: `${user.first_name} ${user.last_name}`,
   email: user.email,
   age: user.age,
   role: user.role,
   loggedby: "Web-App",
   isAdmin: user.role === "admin",
   cart: user.cart,
  };

  const access_token = generateJWToken(tokenUser);

  res.cookie("jwtCookieToken", access_token, {
   maxAge: 60 * 60 * 24 * 7 * 1000,
   httpOnly: true,
  });

  req.logger.info("Usuario logeado exitosamente en la aplicación");
  res.send({ message: "Login successfull" });
 } catch (error) {
  next(error);
 };
};

export const current = async (req, res, next) => {
 try {
  const user = req.user;

  const currentUser = new CurrentDto({
   name: user.name || user.first_name + " " + user.last_name,
   email: user.email,
   age: user.age || null,
   loggedby: user.loggedby,
   isAdmin: user.role === "admin",
   role: user.role,
   cart: user.cart || null,
  });

  if(!currentUser) {
   throw new CustomError("USER_NOT_FOUND", errorDictionary.USER_NOT_FOUND);
  };

  req.logger.info("Acceso a información del usuario actual");
  res.send({ status: "success", currentUser });
 } catch (error) {
  next(error);
 };
};

export const failLogin = async (req, res, next) => {
 next(error);
};

export const failRegister = async (req, res, next) => {
 next(error);
};