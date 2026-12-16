import passport from "passport";
import config from "./config.js";
import jwtStrategy from "passport-jwt";
import passportLocal from "passport-local";
import GitHubStrategy from "passport-github2";
import userModel from "../services/dao/mongo/models/user_model.js";
import cartsModel from "../services/dao/mongo/models/carts_model.js";
import { createHash, isValidPassword, cookieExtractor } from "../utils/utils.js";

const localStrategy = passportLocal.Strategy;

const JwtStrategy = jwtStrategy.Strategy;
const ExtractJWT = jwtStrategy.ExtractJwt;

const initializePassport = () => { passport.use("current", new JwtStrategy({ jwtFromRequest: ExtractJWT.fromExtractors([cookieExtractor]), secretOrKey: config.jwtPrivateKey }, async (jwt_payload, done) => {
  try {
   return done(null, jwt_payload.user);
  } catch (error) {
   return done(error);
  }
 }));

 passport.use("login", new localStrategy({ passReqToCallback: true, usernameField: "email" }, async (req, username, password, done) => {
  try {
   const user = await userModel.findOne({ email: username });
   if (!user) {
    return done(null, false);
   }

   if(!isValidPassword(user, password)) {
    return done(null, false);
   }

   return done(null, user);
  } catch (err) {
   return done(err);
  }
 }));

 passport.use("register", new localStrategy({ passReqToCallback: true, usernameField: "email" }, async (req, username, password, done) => {
  const { first_name, last_name, email, age } = req.body;

  try {
   const exists = await userModel.findOne({ email: username });

   if (exists) {
    return done(null, false);
   }

   const cart = await cartsModel.create({ products: [] });

   const user = {
    first_name,
    last_name,
    age,
    email,
    password: createHash(password),
    loggedby: "WebApp",
    cart: cart._id
   };

   const result = await userModel.create(user);

   return done(null, result);
  } catch (error) {
   return done("Error registrando user: " + error);
  }
 }));

 passport.use("github", new GitHubStrategy({ clientID: config.githubClientId, clientSecret: config.githubClientSecret, callbackUrl: config.githubCallbackUrl }, async (accessToken, refreshToken, profile, done) => {
  try {
   let user = await userModel.findOne({ email: profile._json.email });

   if (!user) {
    const cart = await cartsModel.create({ products: [] });
    let newUser = {
     first_name: profile._json.name || profile.username || "Usuario GitHub",
     last_name: "",
     age: null,
     email: profile._json.email,
     password: "",
     loggedby: "Github",
     cart: cart._id
    };
    const result = await userModel.create(newUser);
    user = result;
   }

   user = await userModel.findById(user._id).populate({
    path: "cart",
    populate: {
     path: "products.product",
     model: "products"
    }
   });

   return done(null, user);
  } catch (error) {
   return done(error);
  }
 }));

 passport.serializeUser((user, done) => {
  done(null, user._id);
 });

 passport.deserializeUser(async (id, done) => {
  try {
   let user = await userModel.findById(id);
   done(null, user);
  } catch (error) {
   done(error);
  }
 });
};

export default initializePassport;