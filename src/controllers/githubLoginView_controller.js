export const githubViewLogin = async (req, res, next) => {
 try {
  req.logger.info("Usuario autenticado correctamente con GitHub");
  res.render("github-login");
 } catch (error) {
  next(error);
 };
};

export const githubViewError = async (req, res, next) => {
 try {
  req.logger.info("Error en la autenticación con GitHub");
  res.render("error", { error: "No se pudo autenticar usando GitHub!" });
 } catch (error) {
  next(error);
 };
};