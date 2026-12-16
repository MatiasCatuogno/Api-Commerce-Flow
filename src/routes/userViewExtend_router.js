import { passportCall } from "../utils/utils.js";
import CustomRouter from "./custom/custom_router.js";
import * as UsersViewController from "../controllers/usersView_controller.js";

export default class UsersViewExtendRouter extends CustomRouter {
 init(){
  this.get("/error", ["", "PUBLIC", "USER_PREMIUM", "ADMIN"], UsersViewController.usersViewError);
  this.get("/login", ["", "PUBLIC", "USER_PREMIUM", "ADMIN"], UsersViewController.usersViewLogin);
  this.get("/logout", ["", "PUBLIC", "USER_PREMIUM", "ADMIN"], UsersViewController.usersViewLogout);
  this.get("/register", ["", "PUBLIC", "USER_PREMIUM", "ADMIN"], UsersViewController.usersViewRegister);
  this.get("/", ["", "PUBLIC", "ADMIN"], passportCall("current"), UsersViewController.usersViewCurrent);
  this.get("/dashboard-admin", ["ADMIN"], passportCall("current"), UsersViewController.usersViewDashboardAdmin);
  this.get("/private", ["USER_PREMIUM", "ADMIN"], passportCall("current"), UsersViewController.usersViewPrivate);
  this.get("/tickets/", ["PUBLIC", "USER_PREMIUM", "ADMIN"], passportCall("current"), UsersViewController.usersViewCartTicketsPurchase);
  this.get("/tickets/:tid", ["PUBLIC", "USER_PREMIUM", "ADMIN"], passportCall("current"), UsersViewController.usersViewCartTicketPurchase);
 }
};