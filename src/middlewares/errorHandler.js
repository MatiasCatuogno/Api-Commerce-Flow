export const errorHandler = (error, req, res, next) => {
 req.logger.fatal(`Error en un controller: ${error.message}`);

 res.setHeader("Content-Type", "application/json");

 const statusCode = error.statusCode || 500;

 return res.status(statusCode).json({
  status: "Error",
  error: error.name || "INTERNAL_ERROR",
  message: error.message || "Error inesperado - reintente en unos minutos o conecte con el administrador",
 });
};