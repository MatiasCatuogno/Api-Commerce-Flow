import { passportCall } from "../utils/utils.js";
import CustomRouter from "./custom/custom_router.js";
import * as CartsController from "../controllers/carts_controller.js";

export default class CartsExtendRouter extends CustomRouter {
 init(){
  this.get("/", [""], CartsController.getCarts);
  this.get("/:cid", [""], CartsController.getCartByIdController);
  this.post("/", [""], CartsController.createCart);
  this.delete("/:cid", [""], CartsController.deleteAllProductsFromCartController);
  this.post("/:cid/product/:pid", [""], CartsController.addProductToCartController);
  this.put("/:cid", [""], CartsController.updateCartController);
  this.get("/:cid/purchase", [""], CartsController.purchaseCartController);
  this.put("/:cid/product/:pid", [""], CartsController.updateProductQuantityController);
  this.delete("/:cid/product/:pid", [""], CartsController.deleteProductFromCartController);
 }
};