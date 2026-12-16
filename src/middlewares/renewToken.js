// Middleware para renovar el JWT automáticamente
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import { generateJWToken } from "../utils/utils.js";

const renewTokenMiddleware = (req, res, next) => {
 try {
  const token = req.cookies.jwtCookieToken;
  if (token) {
   const decoded = jwt.verify(token, config.jwtPrivateKey);

   if (!decoded) {
    throw new Error("Token inválido");
   };

   const tokenExpiration = new Date(decoded.exp * 1000);
   const now = new Date();
   const timeUntilExp = tokenExpiration - now;

   if (timeUntilExp < 24 * 60 * 60 * 1000 && timeUntilExp > 0) {
    const newToken = generateJWToken(decoded.user);
    res.cookie("jwtCookieToken", newToken, {
     maxAge: 60 * 60 * 24 * 7 * 1000, // 7 días
     httpOnly: true,
     secure: config.persistence === "development", // Cambiar a true en producción con HTTPS
    });
   };
   req.user = decoded.user;
  }
  next();
 } catch (error) {
  res.clearCookie("jwtCookieToken");
  next();
 };
};

export default renewTokenMiddleware;