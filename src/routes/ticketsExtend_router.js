import { passportCall } from "../utils/utils.js";
import CustomRouter from "./custom/custom_router.js";
import * as TicketsController from "../controllers/tickets_controller.js";

export default class TicketsExtendRouter extends CustomRouter {
 init(){
  this.get("/", [""], TicketsController.getAllTickets);
  this.get("/:tid", [""], TicketsController.getTicketById);
 }
};