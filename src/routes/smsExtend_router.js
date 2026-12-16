import CustomRouter from "./custom/custom_router.js";
import * as SmsController from "../controllers/sms_controller.js";

export default class SmsExtendRouter extends CustomRouter {
 init(){
  this.get("/", [""], SmsController.sendSMS);
 }
};