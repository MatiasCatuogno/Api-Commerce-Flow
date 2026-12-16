export default class ProductsRepository {
 #dao

 constructor(dao) {
  this.#dao = dao;
 };
 getProducts(limit, page, query, sort) {
  return this.#dao.getProducts(limit, page, query, sort);
 };
 getProductById(cid) {
  return this.#dao.getProductById(cid);
 };
 addProduct(productData) {
  return this.#dao.addProduct(productData);
 };
 updateProduct(id, productData) {
  return this.#dao.updateProduct(id, productData);
 };
 deleteProduct(id) {
  return this.#dao.deleteProduct(id);
 };
 checkStock(productId) {
  return this.#dao.checkStock(productId);
 };
 reduceStock(productId, quantity) {
  return this.#dao.reduceStock(productId, quantity);
 };
};