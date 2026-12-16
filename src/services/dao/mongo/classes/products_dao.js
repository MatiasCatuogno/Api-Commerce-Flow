// Importamos los módulos necesarios para la ejecución de código.
import productsModel from "../models/products_model.js";

export default class ProductsService {
 // Método para obtener todos los productos
 async getProducts(limit, page, query, sort) {
  let result;
  const sortOption = sort === "desc" ? { price: -1 } : { price: 1 };

  if (query) {
   result = await productsModel.paginate({ category: query }, { limit:limit, page:page, sort:sortOption, lean:true });
  } else {
   result = await productsModel.paginate({}, { limit:limit, page:page, sort:sortOption, lean:true });
  };

  const products = {
   products: result.docs,
   totalPages: result.totalPages,
   prevPage: result.prevPage,
   nextPage: result.nextPage,
   page: result.page,
   hasPrevPage: result.hasPrevPage,
   hasNextPage: result.hasNextPage,
   prevLink: result.hasPrevPage ? "/?limit=" + limit + "&page=" + (result.page - 1) : null,
   nextLink: result.hasNextPage ? "/?limit=" + limit + "&page=" + (result.page + 1) : null,
  };

  return products;
 };

 // Método para obtener un producto por ID
 async getProductById(pid) {
  if (!pid) {
   throw new Error(`Producto con ID ${pid} no encontrado`);
  };
  return await productsModel.findOne({ _id:pid }).lean();
 };

 // Método para crear un nuevo producto
 async addProduct(productData) {
  if (!productData) {
   throw new Error(`Datos del producto no válidos`);
  };
  return await productsModel.create(productData);
 };

 // Método para actualizar un producto
 async updateProduct(id, productData) {
  if (!id || !productData) {
   throw new Error(`Datos del producto no válidos`);
  };
  return await productsModel.updateOne({ _id:id }, { $set: productData });
 };

 // Método para eliminar un producto
 async deleteProduct(id) {
  if (!id) {
   throw new Error(`No se encontró la ID ${id}`);
  };
  const result = await productsModel.deleteOne({ _id:id });
  if (!result) {
   throw new Error(`No se encontró el producto con ID ${id}`);
  };
  return result.deletedCount > 0;
 };

 // Método para corroborar stock
 async checkStock(productId) {
  const product = await productsModel.findOne({ _id:productId });
  if (!product) {
   throw new Error(`Producto con ID ${productId} no encontrado`);
  }
  return product.stock;
 };

 // Método para reducir stock
 async reduceStock(productId, quantity) {
  const product = await productsModel.findOne({ _id: productId });

  if (!product) {
   throw new Error(`Producto con ID ${productId} no encontrado`);
  }
  product.stock -= quantity;
  await product.save();
 };
};