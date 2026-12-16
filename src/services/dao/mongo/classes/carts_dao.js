// Importamos los módulos necesarios para la ejecución de código.
import cartsModel from "../models/carts_model.js";
import { CustomError } from "../../../../errors/CustomError.js";
import { errorDictionary } from "../../../../errors/errorDictionary.js";

export default class CartsService {
 // Método para obtener todos los carritos
 async getCarts() {
  return await cartsModel.find().populate("products.product").lean();
 };

 // Método para obtener un carrito por ID
 async getCartById(cid) {
  return await cartsModel.findOne({ _id: cid }).populate("products.product").lean();
 };

 // Método para crear un nuevo carrito
 async createCart() {
  return await cartsModel.create({ products: [] });
 };

 // Método para agregar un producto al carrito
 async addProductToCart(cartId, productId) {
  let cart = await cartsModel.findOne({ _id: cartId });
  let product = cart.products.find((item) => item.product.equals(productId));

  if (product) {
   product.quantity += 1;
  } else {
   let product = { product: productId, quantity: 1 };
   cart.products.push(product);
  };

  return await cart.save();
 };

 // Método para actualizar la cantidad de un producto en el carrito
 async updateProductQuantity(cartId, productId, quantity) {
  let cart = await cartsModel.findOne({ _id: cartId });
  let product = cart.products.find((item) => item.product.equals(productId));
  
  if (product) {
   product.quantity = quantity;
  } else {
   return null;
  };

  return await cart.save();
 };

 // Método para actualizar el carrito con nuevos productos
 async updateCart(cartId, products) {
  return await cartsModel.updateOne({ _id: cartId }, { products });
 };

 // Método para vaciar el carrito
 async clearCart(cartId) {
  return await cartsModel.updateOne({ _id: cartId }, { products: [] });
 };

 // Método para eliminar un producto del carrito
 async deleteProductCart(cartId, productId) {
  let cart = await cartsModel.findOne({ _id: cartId });
  cart.products = cart.products.filter((item) => !item.product.equals(productId));

  return await cart.save();
 };
};