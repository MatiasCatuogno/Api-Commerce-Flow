// Imports necesarios para el funcionamiento del servidor
import os from "os";
import path from "path";
import colors from "colors";
import cluster from "cluster";
import express from "express";
import mongoose from "mongoose";
import passport from "passport";
import { Server } from "socket.io";
import session from "express-session";
import MongoStore from "connect-mongo";
import config from "./config/config.js";
import __dirname from "./utils/utils.js";
import cookieParser from "cookie-parser";
import swaggerJsdoc from "swagger-jsdoc";
import handlebars from "express-handlebars";
import swaggerUiExpress from "swagger-ui-express";
import MongoSingleton from "./config/mongodb_singleton.js";
import SmsExtendRouter from "./routes/smsExtend_router.js";
import { middlewareLogger, logger } from "./utils/utils.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import ViewExtendRouter from "./routes/viewExtend_router.js";
import initializePassport from "./config/passport_config.js";
import MocksExtendRouter from "./routes/mocksExtend_router.js";
import CartsExtendRouter from "./routes/cartsExtend_router.js";
import EmailExtendRouter from "./routes/emailExtend_router.js";
import renewTokenMiddleware from "./middlewares/renewToken.js";
import GithubExtendRouter from "./routes/githubExtend_router.js";
import TicketsExtendRouter from "./routes/ticketsExtend_router.js";
import SessionExtendRouter from "./routes/sessionExtend_router.js";
import ProductsExtendRouter from "./routes/productsExtend_router.js";
import UsersViewExtendRouter from "./routes/userViewExtend_router.js";
import LoggerTestExtendRouter from "./routes/loggersExtend_router.js";
import ProductsService from "./services/dao/mongo/classes/products_dao.js";

if (cluster.isPrimary && config.mode === "production") {
 for (let i = 0; i < os.cpus().length; i++) {
  cluster.fork();
 }

 cluster.on("exit", (worker, code, signal) => {
  logger.fatal(`Worker ${worker.process.pid} died. Forking a new worker.`.green);
  cluster.fork();
 });
} else {
 // Creamos una instancia de express
 const app = express();

 // Creamos el servidor http
 const httpServer = app.listen(config.port, () => { });

 const mongoConnectionPromise = MongoSingleton.getInstance()
  .then(() => mongoose.connection.getClient());

 mongoConnectionPromise
  .then(() => console.log("MongoDB conectado correctamente".green))
  .catch((error) => console.error("No se pudo conectar a MongoDB. El servidor continuará sin persistencia:", error.message));

 // Configuración de Swagger
 const swaggerOptions = {
  definition: {
   openapi: "3.0.1",
   info: {
    version: "1.0.0",
    title: "CommerceFlow API Documentation",
    description: "API REST para la gestión de un flujo completo de comercio electrónico, incluyendo catálogo, carrito, autenticación, autorización, proceso de compra y generación de tickets.",
   },
   servers: [
    { url: config.testing, description: "Testing" },
    { url: config.development, description: "Development" },
    { url: config.production, description: "Production" },
   ],
  },
  apis: [path.join(__dirname, "..", "docs", "openapi", "*.openapi.yaml").split(path.sep).join("/")]
 }

 // Generamos la documentación de Swagger
 const specs = swaggerJsdoc(swaggerOptions);

 // Creamos SocketServer
 const socketServer = new Server(httpServer);

 // Configuramos el motor de plantillas handlebars
 app.engine("handlebars", handlebars.engine());
 app.set("views", path.join(__dirname, "..", "views"));
 app.set("view engine", "handlebars");

 // Middleware de ruta estática
 app.use(express.static(path.join(__dirname, "..", "public")));

 // Middleware para parsear el body de las peticiónes
 app.use(express.json());
 app.use(express.urlencoded({ extended: true }));

 // Iniciamos Session
 const sessionStore = MongoStore.create({
  clientPromise: mongoConnectionPromise,
  ttl: 60 * 60 * 24 * 7, // 7 días en segundos
 });
 sessionStore.collectionP.catch((error) => {
  console.error("No se pudo iniciar el almacén de sesiones:", error.message);
 });

 app.use(session({
  store: sessionStore,
  secret: config.secretSesion,
  resave: true,
  rolling: true,
  saveUninitialized: false,
  cookie: {
   maxAge: 60 * 60 * 24 * 7 * 1000, // 7 días en milisegundos (ajusta aquí la duración de la sesión)
   httpOnly: true,
   secure: config.persistence === "production", // Solo en desarrollo, antes de subir a un host, cambiar a production!!.
  },
 }));

 // Cookie Parser
 app.use(cookieParser(config.cookieParserFirma));

 // Renew Token & Session
 app.use(renewTokenMiddleware);

 // Middlewares Passport
 initializePassport();
 app.use(passport.initialize());
 app.use(passport.session());

 // Extend Router
 const smsExtendRouter = new SmsExtendRouter();
 const viewExtendRouter = new ViewExtendRouter();
 const mocksExtendRouter = new MocksExtendRouter();
 const cartsExtendRouter = new CartsExtendRouter();
 const emailExtendRouter = new EmailExtendRouter();
 const githubExtendRouter = new GithubExtendRouter();
 const ticketsExtendRouter = new TicketsExtendRouter();
 const sessionExtendRouter = new SessionExtendRouter();
 const productsExtendRouter = new ProductsExtendRouter();
 const usersViewExtendRouter = new UsersViewExtendRouter();
 const loggerTestExtendRouter = new LoggerTestExtendRouter();

 // Rutas de la API
 app.use(middlewareLogger);
 app.use("/", viewExtendRouter.getRouter());
 app.use("/api/sms", smsExtendRouter.getRouter());
 app.use("/github", githubExtendRouter.getRouter());
 app.use("/users", usersViewExtendRouter.getRouter());
 app.use("/api/mocks", mocksExtendRouter.getRouter());
 app.use("/api/carts", cartsExtendRouter.getRouter());
 app.use("/api/email", emailExtendRouter.getRouter());
 app.use("/api/tickets", ticketsExtendRouter.getRouter());
 app.use("/api/sessions", sessionExtendRouter.getRouter());
 app.use("/api/products", productsExtendRouter.getRouter());
 app.use("/api/loggerTest", loggerTestExtendRouter.getRouter());
 app.use("/apidocs", swaggerUiExpress.serve, swaggerUiExpress.setup(specs));
 app.use(errorHandler);

 const ProductsServices = new ProductsService();

 // Utilizamos Web Socket - SocketServer
 socketServer.on("connection", async (socket) => {
  const products = await ProductsServices.getProducts();
  socket.emit("realtimeproducts", products.products);

  socket.on("nuevoProducto", async (data) => {
   await ProductsServices.addProduct(data);

   const products = await ProductsServices.getProducts();
   socket.emit("realtimeproducts", products.products);
  });

  socket.on("deleteProduct", async (data) => {
   await ProductsServices.deleteProduct(data);

   const products = await ProductsServices.getProducts();
   socket.emit("realtimeproducts", products.products);
  });
 });
};