export default class CartsRepository {
 #dao

 constructor(dao) {
  this.#dao = dao;
 }
 getCarts() {
  return this.#dao.getCarts();
 };
 getCartById(cid) {
  return this.#dao.getCartById(cid);
 };
 createCart() {
  return this.#dao.createCart();
 };
 generateTicketOrder(amount, purchaser) {
  return this.#dao.generateTicketOrder(amount, purchaser);
 }
 addProductToCart(cartId, productId) {
  return this.#dao.addProductToCart(cartId, productId);
 };
 updateCart(cartId, products) {
  return this.#dao.updateCart(cartId, products);
 };
 updateProductQuantity(cartId, productId, quantity) {
  return this.#dao.updateProductQuantity(cartId, productId, quantity);
 };
 clearCart(cartId) {
  return this.#dao.clearCart(cartId);
 };
 deleteProductCart(cartId, productId) {
  return this.#dao.deleteProductCart(cartId, productId);
 };
};