export default class UsersRepository {
 #dao

 constructor(dao) {
  this.#dao = dao;
 };
 getUsers() {
  return this.#dao.getUsers();
 };
 mockUsers(params) {
  return this.#dao.mockUsers(params);
 };
 deleteUsers() {
  return this.#dao.deleteUsers();
 };
};