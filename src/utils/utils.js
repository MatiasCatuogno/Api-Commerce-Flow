import bcrypt from "bcrypt";
import winston from "winston";
import jwt from "jsonwebtoken";
import { dirname } from "path";
import passport from "passport";
import { fileURLToPath } from "url";
import config from "../config/config.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const createHash = (password) => bcrypt.hashSync(password, bcrypt.genSaltSync(10));

export const isValidPassword = (user, password) => {
 return bcrypt.compareSync(password, user.password)
};

export const generateJWToken = (user) => {
 return jwt.sign({ user }, config.jwtPrivateKey, { expiresIn: "7d" });
};

export const passportCall = (strategy) => {
 return async (req, res, next) => {
  passport.authenticate(strategy, function (err, user, info) {
   if (err) return next(err);
   if (!user) {
    return res.status(401).send({ error: info.messages ? info.messages : info.toString() });
   }
   req.user = user;

   next();
  })(req, res, next);
 };
};

export const cookieExtractor = (req) => {
 let token = null;
 if (req && req.cookies) {
  token = req.cookies["jwtCookieToken"];
 }
 return token;
};

export const customLevelsOptions = {
 levels: {
  fatal: 0,
  error: 1,
  warn: 2,
  info: 3,
  http: 4,
  debug: 5,
 },
 colors: {
  fatal: "magenta",
  error: "red",
  warn: "yellow",
  info: "blue",
  http: "green",
  debug: "white",
 }
};

winston.addColors(customLevelsOptions.colors);

const buildLogger = () => {
 if (process.env.NODE_ENV === "production") {
  return winston.createLogger({
   levels: customLevelsOptions.levels,
   transports: [
    new winston.transports.Console({
     level: "info",
     format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
     )
    }),
    new winston.transports.File({
     filename: "./src/logs/winston_errors.log",
     level: "error",
     format: winston.format.simple(),
    }),
   ]
  });
 } else {
  return winston.createLogger({
   levels: customLevelsOptions.levels,
   transports: [
    new winston.transports.Console({
     level: "debug",
     format: winston.format.combine(
      winston.format.colorize(),
      winston.format.simple()
     ),
    }),
   ],
  });
 };
};

export const logger = buildLogger();

export const middlewareLogger = (req, res, next) => {
 req.logger = logger;
 next();
};

export default __dirname;