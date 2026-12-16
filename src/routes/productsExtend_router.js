import { passportCall } from "../utils/utils.js";
import CustomRouter from "./custom/custom_router.js";
import * as ProductsController from "../controllers/products_controller.js";

export default class ProductsExtendRouter extends CustomRouter {
 init(){
  this.post("/", [""], ProductsController.addProduct);
  this.put("/:id", [""], ProductsController.updateProduct);
  this.delete("/:id", [""], ProductsController.deleteProduct);
  this.get("/", [""], ProductsController.getAllProducts);
  this.get("/:id", [""], ProductsController.getProductById);
 }
};