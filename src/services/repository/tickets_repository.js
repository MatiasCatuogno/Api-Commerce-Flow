export default class TicketsRepository {
 #dao

 constructor(dao) {
  this.#dao = dao;
 };
 getTickets() {
  return this.#dao.getTickets();
 };
 getTicketById(tid) {
  return this.#dao.getTicketById(tid);
 };
 generateTicketOrder(amount, purchaser) {
  return this.#dao.generateTicketOrder(amount, purchaser);
 };
};