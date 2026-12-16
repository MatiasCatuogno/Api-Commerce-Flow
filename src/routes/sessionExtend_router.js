import passport from "passport";
import CustomRouter from "./custom/custom_router.js";
import * as SessionsController from "../controllers/sessions_controller.js";

export default class SessionExtendRouter extends CustomRouter {
 init(){
  this.get("/fail-login", [""], SessionsController.failLogin);
  this.get("/fail-register", [""], SessionsController.failRegister);
  this.get("/current", [""], SessionsController.current);
  this.get("/github", [""], passport.authenticate("github", { scope: ["user:email"] }), SessionsController.github);
  this.post("/login", [""], passport.authenticate("login", { failureRedirect: "/api/sessions/fail-login" }), SessionsController.login);
  this.get("/githubcallback", [""], passport.authenticate("github", { failureRedirect: "/github/error" }), SessionsController.githubCallback);
  this.post("/register", [""], passport.authenticate("register", { failureRedirect: "/api/sessions/fail-register" }), SessionsController.register);
 }
};