import { passportCall } from "../utils/utils.js";
import CustomRouter from "./custom/custom_router.js";
import * as EmailController from "../controllers/email_controller.js";

export default class EmailExtendRouter extends CustomRouter {
 init(){
  this.get("/", [""], EmailController.sendEmail);
  this.get("/attachments", [""], EmailController.sendEmailWithAttachments);
 }
};