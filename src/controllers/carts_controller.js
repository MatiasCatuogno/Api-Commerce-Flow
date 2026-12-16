// Importamos el modelo del carrito
import { CustomError } from "../errors/CustomError.js";
import { CartsService } from "../services/services.js";
import { TicketsService } from "../services/services.js";
import { ProductsService } from "../services/services.js";
import { errorDictionary } from "../errors/errorDictionary.js";

// Función para obtener todos los carritos
export const getCarts = async (req, res, next) => {
 try {
  const carts = await CartsService.getCarts();

  if (!carts) {
   throw new CustomError("CARTS_NOT_FOUNDED", errorDictionary.CARTS_NOT_FOUNDED);
  };

  req.logger.info("Carritos obtenidos correctamente");
  return res.status(200).json({ status: "Success", payload: carts });
 } catch (error) {
  next(error);
 };
};

// Función para obtener un carrito por ID
export const getCartByIdController = async (req, res, next) => {
 try {
  const { cid } = req.params;
  const cart = await CartsService.getCartById(cid);

  if (!cart) {
   throw new CustomError("CART_NOT_FOUNDED", errorDictionary.CART_NOT_FOUNDED);
  };

  req.logger.info("Carrito obtenido correctamente");
  return res.status(200).json({ status: "Success", payload: cart });
 } catch (error) {
  next(error);
 };
};

// Función para crear un nuevo carrito
export const createCart = async (req, res, next) => {
 try {
  const newCart = await CartsService.createCart();

  if (!newCart) {
   throw new CustomError("ERROR_CREATING_CART", errorDictionary.ERROR_CREATING_CART);
  };

  req.logger.info("Carrito creado correctamente");
  return res.status(201).json({ status: "Success", payload: newCart });
 } catch (error) {
  next(error);
 }
};

// Función para agregar un producto al carrito
export const addProductToCartController = async (req, res, next) => {
 try {
  const { cid, pid } = req.params;

  const updatedCart = await CartsService.addProductToCart(cid, pid);

  if (!updatedCart) {
   throw new CustomError("ERROR_ADDING_PRODUCT_ON_CART", errorDictionary.ERROR_ADDING_PRODUCT_ON_CART);
  };

  req.logger.info("Producto agregado al carrito correctamente");
  return res.status(200).json({ status: "Success", payload: updatedCart });
 } catch (error) {
  next(error);
 };
};

// Función para actualizar los productos del carrito
export const updateCartController = async (req, res, next) => {
 try {
  const { cid } = req.params;
  const { products } = req.body;
  const updatedCart = await CartsService.updateCart(cid, products);

  if (!updatedCart) {
   throw new CustomError("ERROR_UPDATING_CARTS", errorDictionary.ERROR_UPDATING_CARTS);
  };

  req.logger.info("Carrito actualizado correctamente");
  return res.status(200).json({ status: "Success", payload: updatedCart });
 } catch (error) {
  next(error);
 };
};

// Función para actualizar la cantidad de un producto en el carrito
export const updateProductQuantityController = async (req, res, next) => {
 try {
  const { id: cid, pid: pid } = req.params;
  const { quantity } = req.body;
  const updatedCart = await CartsService.updateProductQuantity(cid, pid, quantity);

  if (!updatedCart) {
   throw new CustomError("ERROR_UPDATE_PRODUCT_QUANTITY", errorDictionary.ERROR_UPDATE_PRODUCT_QUANTITY);
  };

  req.logger.info("Cantidad del producto en el carrito actualizada correctamente");
  return res.status(200).json({ status: "Success", payload: updatedCart });
 } catch (error) {
  next(error);
 };
};

// Función para eliminar los productos de un carrito
export const deleteAllProductsFromCartController = async (req, res, next) => {
 try {
  const { cid } = req.params;
  const cartCleared = await CartsService.clearCart(cid);

  if (!cartCleared) {
   throw new CustomError("ERROR_DELETING_ALL_PRODUCTS_FROM_CART", errorDictionary.ERROR_DELETING_ALL_PRODUCTS_FROM_CART);
  };

  req.logger.info("Carrito vaciado correctamente");
  return res.status(200).json({ message: "Carrito vaciado correctamente" });
 } catch (error) {
  next(error);
 };
};

// Función para eliminar un producto del carrito
export const deleteProductFromCartController = async (req, res, next) => {
 try {
  const { cid, pid } = req.params;
  const updatedCart = await CartsService.deleteProductCart(cid, pid);

  if (!updatedCart) {
   throw new CustomError("ERROR_DELETING_PRODUCT_FROM_CART", errorDictionary.ERROR_DELETING_PRODUCT_FROM_CART);
  };

  req.logger.info("Producto eliminado del carrito correctamente");
  return res.status(200).json({ status: "Success", payload: updatedCart });
 } catch (error) {
  next(error);
 };
};

// Función para finalizar la compra de los productos del carrito
export const purchaseCartController = async (req, res, next) => {
 try {
  const user = req.user;
  const email = user.email;
  const purchaser = email;
  const { cid } = req.params;

  const cart = await CartsService.getCartById(cid);

  if (!cart) {
   throw new CustomError("ERROR_PURCHASING_CART", errorDictionary.ERROR_PURCHASING_CART);
  };

  const productsToPurchase = cart.products;
  const productsNotAvailable = [];
  const purchasedProducts = [];

  for (const product of productsToPurchase) {
   const productId = product.product._id || product.product || product.pid;

   if (!productId) {
    productsNotAvailable.push(product);
    continue;
   };

   const stockAvailable = await ProductsService.checkStock(productId);

   if (stockAvailable > 0) {
    const quantityToPurchase = Math.min(stockAvailable, product.quantity);

    await ProductsService.reduceStock(productId, quantityToPurchase);
    purchasedProducts.push({...product, quantity: quantityToPurchase});

    if (product.quantity > quantityToPurchase) {
     productsNotAvailable.push({ ...product, quantity: product.quantity - quantityToPurchase });
    }
   } else {
    productsNotAvailable.push(product);
   }
  };

  if (productsNotAvailable.length > 0) {
   await CartsService.updateCart(cid, { products: productsNotAvailable });
  } else {
   await CartsService.clearCart(cid);
  };

  const purchasedAmount = purchasedProducts.reduce((total, item) => {
   if (!item.product || typeof item.product.price !== "number") {
    return total;
   }
   return total + item.product.price * item.quantity;
  }, 0);

  const amount = purchasedAmount;
  const ticket = await TicketsService.generateTicketOrder(amount, purchaser);

  req.logger.info("Ticket: ", ticket + " " + "Productos no comprados por falta de stock: ", JSON.stringify(productsNotAvailable, null, 2));
  return res.redirect(`/users/tickets/${ticket._id}`);
 } catch (error) {
  next(error);
 };
};