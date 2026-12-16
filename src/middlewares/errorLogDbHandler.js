import fs from "fs";
import os from "os";

export const errorHandler = (error, req, res, next) => {
 let logFile = "./src/logs/custom_errors.log";

 let user = os.userInfo().username;
 let host = os.hostname();

 if (fs.existsSync(logFile)) {
  fs.appendFileSync(logFile, "\n" + JSON.stringify({ fecha: new Date(), error: error.message, host, user }))
 } else {
  fs.writeFileSync(logFile, JSON.stringify({ fecha: new Date(), error: error.message, host, user }))
 }

 return res.status(statusCode).json({
  status: "Error",
  error: error.name || "INTERNAL_ERROR",
  message: error.message || "Error inesperado - reintente en unos minutos o conecte con el administrador",
 });
};