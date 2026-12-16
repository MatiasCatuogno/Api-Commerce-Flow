import { passportCall } from "../utils/utils.js";
import CustomRouter from "./custom/custom_router.js";
import * as ViewController from "../controllers/view_controller.js";

export default class ViewExtendRouter extends CustomRouter {
 init(){
  this.get("/", ["", "PUBLIC", "ADMIN"], ViewController.getProductsController);
  this.get("/realtimeproducts", ["", "PUBLIC", "ADMIN"], ViewController.realTimeProductsController);
  this.get("/carts/:cid", ["PUBLIC"], passportCall("current"), ViewController.getCartsByIdController);
  this.get("/products/:pid", ["PUBLIC", "ADMIN"], passportCall("current"), ViewController.getProductsByIdController);
 }
};