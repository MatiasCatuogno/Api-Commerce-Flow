// Importamos el modelo de los productos
import { CustomError } from "../errors/CustomError.js";
import { ProductsService } from "../services/services.js";
import { errorDictionary } from "../errors/errorDictionary.js";

// Función para obtener todos los productos
export const getAllProducts = async (req, res, next) => {
 try {
  const limit = req.query.limit ? parseInt(req.query.limit) : 10;
  const page = req.query.page && req.query.page >= 1 ? parseInt(req.query.page) : 1;
  const query = req.query.query ? req.query.query : "";
  const sort = req.query.sort ? req.query.sort : "asc";

  const { products, totalPages, prevPage, nextPage, hasPrevPage, hasNextPage, prevLink, nextLink } = await ProductsService.getProducts(limit, page, query, sort);

  if (!products) {
   throw new CustomError("PRODUCTS_NOT_FOUNDED", errorDictionary.PRODUCTS_NOT_FOUNDED);
  };

  req.logger.info("Productos obtenidos correctamente");
  res.status(200).json({ status: "Success", payload: products, totalPages: totalPages, prevPage: prevPage, nextPage: nextPage, page: page, hasPrevPage: hasPrevPage, hasNextPage: hasNextPage, prevLink: prevLink, nextLink: nextLink});
 } catch (error) {
  next(error);
 };
};

// Función para obtener un producto por ID
export const getProductById = async (req, res, next) => {
 try {
  const product = await ProductsService.getProductById(req.params.id);

  if (!product) {
   throw new CustomError("PRODUCT_NOT_FOUNDED", errorDictionary.PRODUCT_NOT_FOUNDED);
  };

  req.logger.info("Producto obtenido correctamente");
  res.status(200).json({ status: "Success", payload: product });
 } catch (error) {
  next(error);
 };
};

// Función para agregar un producto
export const addProduct = async (req, res, next) => {
 try {
  const { title, description, code, price, stock, category, thumbnails } = req.body;
  const status = true;

  if (!title || !description || !code || !price || !stock || !category ) {
   throw new CustomError("ERROR_ADDING_PRODUCT", errorDictionary.ERROR_ADDING_PRODUCT);
  };

  const createdProduct = await ProductsService.addProduct({ title, description, code, price, status, stock, category, thumbnails });

  if (!createdProduct) {
   throw new CustomError("ERROR_ADDING_PRODUCT", errorDictionary.ERROR_ADDING_PRODUCT);
  };

  req.logger.info("Productos agregados correctamente");
  res.status(201).json({ status: "success", payload: createdProduct });
 } catch (error) {
  next(error);
 };
};

// Función para modificar un producto
export const updateProduct = async (req, res, next) => {
 try {
  const { id } = req.params;
  const updatedData = req.body;

  const updateProduct = await ProductsService.updateProduct(id, updatedData);

  if (!updateProduct) {
   throw new CustomError("PRODUCTS_NOT_UPDATED", errorDictionary.PRODUCTS_NOT_UPDATED);
  };

  req.logger.info("Productos actualizados correctamente");
  res.status(200).json({ status: "success", payload: updateProduct });
 } catch(error) {
  next(error);
 };
};

// Función para eliminar un producto
export const deleteProduct = async (req, res, next) => {
 try {
  const isDeleted = await ProductsService.deleteProduct(req.params.id);

  if (!isDeleted) {
   throw new CustomError("ERROR_DELETING_PRODUCT", errorDictionary.PRODUCT_NOT_FOUNDED);
  };

  req.logger.info("Productos eliminado correctamente");
  res.status(200).json({ "message": "Producto eliminado correctamente" });
 } catch (error) {
  next(error);
 };
};