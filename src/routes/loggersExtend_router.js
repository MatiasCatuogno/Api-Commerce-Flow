import { passportCall } from "../utils/utils.js";
import CustomRouter from "./custom/custom_router.js";
import { loggerController }  from "../controllers/logger_controller.js";

export default class LoggerTestExtendRouter extends CustomRouter {
 init(){
  this.get("/", [""], loggerController);
 }
};