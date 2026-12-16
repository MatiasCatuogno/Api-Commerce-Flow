import factory from "./factory.js";

import UsersRepository from "./repository/users_repository.js";
import CartsRepository from "./repository/carts_repository.js";
import TicketsRepository from "./repository/tickets_repository.js";
import ProductsRepository from "./repository/products_repository.js";

export const UsersService = new UsersRepository(factory.usersService);
export const CartsService = new CartsRepository(factory.cartsService);
export const TicketsService = new TicketsRepository(factory.ticketsService);
export const ProductsService = new ProductsRepository(factory.productsService);