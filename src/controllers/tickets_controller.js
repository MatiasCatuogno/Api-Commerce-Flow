// Importamos el modelo del carrito
import { CustomError } from "../errors/CustomError.js";
import { TicketsService } from "../services/services.js";
import { errorDictionary } from "../errors/errorDictionary.js";

// Función para obtener todos los carritos
export const getAllTickets = async (req, res, next) => {
 try {
  const tickets = await TicketsService.getTickets();

  if (!tickets) {
   throw new CustomError("TICKETS_NOT_FOUND", errorDictionary.TICKETS_NOT_FOUND);
  };

  req.logger.info("Tickets obtenidos correctamente");
  res.status(200).json({ status: "success", payload: tickets });
 } catch (error) {
  next(error);
 };
};

// Función para obtener un carrito por ID
export const getTicketById = async (req, res, next) => {
 try {
  const { tid } = req.params;
  const ticket = await TicketsService.getTicketById(tid);

  if (!ticket) {
   throw new CustomError("TICKET_NOT_FOUND", errorDictionary.TICKET_NOT_FOUND);
  };

  req.logger.info("Ticket obtenidos correctamente");
  res.status(200).json({ status: "success", payload: ticket });
 } catch (error) {
  next(error);
 };
};