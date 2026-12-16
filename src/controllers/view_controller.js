import mongoose from "mongoose";
import { CustomError } from "../errors/CustomError.js";
import { CartsService } from "../services/services.js";
import { ProductsService } from "../services/services.js";
import { errorDictionary } from "../errors/errorDictionary.js";

export const getProductsController = async (req, res, next) => {
 try {
  const { limit, page, query, sort } = req.query;

  if (mongoose.connection.readyState !== 1) {
   req.logger.warn("MongoDB no disponible; mostrando catálogo vacío.");
   return res.render("home", {
    title: "Home",
    products: {
     products: [],
     totalPages: 0,
     prevPage: null,
     nextPage: null,
     page: 1,
     hasPrevPage: false,
     hasNextPage: false,
     prevLink: null,
     nextLink: null,
    },
   });
  }

  const products = await ProductsService.getProducts(limit, page, query, sort);

  if (!products) {
   throw new CustomError("PRODUCTS_NOT_FOUNDED", errorDictionary.PRODUCTS_NOT_FOUNDED);
  };

  req.logger.info("Productos obtenidos correctamente.");
  res.render("home", { title: "Home", products });
 } catch (error) {
  next(error);
 };
};

export const getProductsByIdController = async (req, res, next) => {
 try {
  const user = req.user;
  const cid = user.cart._id;
  const { pid } = req.params;

  const cart = await CartsService.getCartById(cid);
  if (!cart) {
   throw new CustomError("CART_NOT_FOUNDED", errorDictionary.CART_NOT_FOUNDED);
  };

  const product = await ProductsService.getProductById(pid);
  if (!product) {
   throw new CustomError("PRODUCT_NOT_FOUNDED", errorDictionary.PRODUCT_NOT_FOUNDED);
  };

  req.logger.info("Producto obtenido correctamente.");
  res.render("product", { title: "Product Details", product, cart });
 } catch (error) {
  next(error);
 };
};

export const realTimeProductsController = (req, res, next) => {
 try {
  req.logger.info("Vista de productos en tiempo real.");
  res.render("realtimeproducts", { title: "Real Time Products"});
 } catch (error) {
  next(error);
 };
};

export const getCartsByIdController = async (req, res, next) => {
 try {
  const cart = await CartsService.getCartById(req.params.cid);

  if (!cart) {
   throw new CustomError("CART_NOT_FOUNDED", errorDictionary.CART_NOT_FOUNDED);
  };

  req.logger.info("Carrito obtenido correctamente.");
  res.render("cart", { title: "Cart Details", cart });
 } catch (error) {
  next(error);
 };
};