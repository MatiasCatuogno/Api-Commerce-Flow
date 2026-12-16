export default class CurrentDto {
 constructor(user) {
  this.name = user.name;
  this.email = user.email;
  this.age = user.age ?? "No disponible";
  this.loggedby = user.loggedby;
  this.isAdmin = user.isAdmin;
  this.role = user.role;
  this.cart = user.cart;
 }
};