import { passportCall } from "../utils/utils.js";
import CustomRouter from "./custom/custom_router.js";
import * as Users from "../controllers/usersView_controller.js";

export default class MocksExtendRouter extends CustomRouter {
 init(){
  this.get("/mockingusers", [""], Users.usersViewMocks);
 }
};