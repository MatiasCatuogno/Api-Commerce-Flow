export default class UserDTO {
 constructor(user) {
  this.name = user.name;
  this.email = user.email;
  this.age = user.age;
  this.loggedby = user.loggedby;
  this.isAdmin = user.isAdmin;
  this.role = user.role;
  this.cart = user.cart;
  this.last_connection = user.last_connection;
 }
};