import ticketModel from "../models/ticket_model.js";

export default class TicketsService {
 async getTickets() {
  return await ticketModel.find().lean();
 }
 async getTicketById(tid) {
  return await ticketModel.findOne({ _id: tid }).lean();
 }
 async generateTicketOrder(amount, purchaser) {
  try {
   const ticket = await ticketModel.create({
    purchase_datetime: new Date(),
    amount,
    purchaser
   });
   return ticket;
  } catch (error) {
   logger.info("Error al generar el ticket:", error);
   console.error("Error al generar el ticket:", error);
   throw error;
  };
 }
};