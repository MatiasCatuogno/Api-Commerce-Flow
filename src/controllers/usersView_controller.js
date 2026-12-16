import CurrentDto from "../services/dto/current_dto.js";
import { CustomError } from "../errors/CustomError.js";
import { UsersService } from "../services/services.js";
import { TicketsService } from "../services/services.js";
import { generateMockUsers } from "../mocks/users_mock.js";
import { errorDictionary } from "../errors/errorDictionary.js";

export const usersViewLogin = async (req, res, next) => {
 try {
  req.logger.info("Renderizando vista de login");
  res.render("login");
 } catch (error) {
  next(error);
 };
};

export const usersViewRegister = async (req, res, next) => {
 try {
  req.logger.info("Renderizando vista de registro");
  res.render("register");
 } catch (error) {
  next(error);
 };
};

export const usersViewLogout = async (req, res, next) => {
 try {
  req.session.destroy((err) => {
   if (err) {
    throw new CustomError(ERROR_LOGOUT_VIEW, errorDictionary.ERROR_LOGOUT_VIEW);
   };
   res.clearCookie("connect.sid");
   res.clearCookie("jwtCookieToken");
   req.logger.info("Renderizando vista de logout");
   res.redirect("/");
  });
 } catch (error) {
  next(error);
 };
};

export const usersViewCurrent = async (req, res, next) => {
 try {
  const userDto = new CurrentDto(req.user);
  req.logger.info("Renderizando vista de user");
  res.render("profile", { user: userDto });
 } catch (error) {
  next(error);
 };
};

export const usersViewDashboardAdmin = async (req, res, next) => {
 try {
  const userDto = new CurrentDto(req.user);
  req.logger.info("Renderizando vista de admin");
  res.render("admin", { user: userDto });
 } catch (error) {
  next(error);
 };
};

export const usersViewPrivate = async (req, res, next) => {
 try {
  req.logger.info("Renderizando vista de admin");
  res.render("admin", { user: req.user });
 } catch (error) {
  next(error);
 };
};

export const usersViewError = async (req, res, next) => {
 try {
  req.logger.info("Renderizando vista de error");
  res.render("error");
 } catch (error) {
  next(error);
 };
};

export const usersViewMocks = async (req, res, next) => {
 try {
  const mockUsers = await generateMockUsers(1);
  if (!mockUsers) {
   throw new CustomError("ERROR_GENERATING_USERS", errorDictionary.ERROR_GENERATING_USERS);
  };

  let users;
  try {
   users = await UsersService.mockUsers(mockUsers);
  } catch (err) {
   req.logger.error("[mocks] Error en UsersService.mockUsers:", err);
   throw err;
  };

  if (!users) {
   throw new CustomError("ERROR_INSERT_USERS", errorDictionary.ERROR_INSERT_USERS);
  };

  req.logger.info("Usuarios creados correctamente");
  res.send({ status: "success", payload: users });
 } catch (error) {
  next(error);
 };
};

export const usersViewCartTicketPurchase = async (req, res) => {
 try {
  const user = req.user;
  const cart = user.cart;
  const { tid } = req.params;

  const ticket = await TicketsService.getTicketById(tid);

  if(!ticket) {
   throw new CustomError("TICKET_NOT_FOUND", errorDictionary.TICKET_NOT_FOUND);
  };

  req.logger.info("Renderizando vista del ticket");
  res.render("ticket", { user, cart, ticket });
 } catch (error) {
  next(error);
 };
};

export const usersViewCartTicketsPurchase = async (req, res) => {
 try {
  const user = req.user;
  const cart = user.cart;
  const tickets = await TicketsService.getTickets();

  if(!tickets) {
   throw new CustomError("TICKETS_NOT_FOUND", errorDictionary.TICKETS_NOT_FOUND);
  };

  req.logger.info("Renderizando vista de los tickets");
  res.render("tickets", { user, cart, tickets });
 } catch (error) {
  next(error);
 };
};