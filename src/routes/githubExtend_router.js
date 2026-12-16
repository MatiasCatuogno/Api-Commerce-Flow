import CustomRouter from "./custom/custom_router.js";
import * as GithubLoginViewController from "../controllers/githubLoginView_controller.js";

export default class GithubExtendRouter extends CustomRouter {
 init(){
  this.get("/login", [""], GithubLoginViewController.githubViewLogin);
  this.get("/error", [""], GithubLoginViewController.githubViewError);
 }
};