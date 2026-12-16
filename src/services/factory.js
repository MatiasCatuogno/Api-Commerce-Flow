import config from "../config/config.js";

let cartsService;
let usersService;
let ticketsService;
let productsService;

async function initializeServices() {
 switch (config.persistence) {
  case "mongodb":
   // Importa dinámicamente los servicios
   const { default: CartsService } = await import ("./dao/mongo/classes/carts_dao.js");
   const { default: UsersService } = await import ("./dao/mongo/classes/users_dao.js");
   const { default: TicketsService } = await import ("./dao/mongo/classes/tickets_dao.js");
   const { default: ProductsService } = await import ("./dao/mongo/classes/products_dao.js");

   cartsService = new CartsService();
   usersService = new UsersService();
   ticketsService = new TicketsService();
   productsService = new ProductsService();
   break;

  default:
   throw new Error(`Persistencia "${config.persistence}" no soportada.`);
 }
};

await initializeServices();

export default { cartsService, usersService, ticketsService, productsService };