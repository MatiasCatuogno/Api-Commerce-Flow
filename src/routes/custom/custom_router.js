import { Router } from "express";
import jwt from "jsonwebtoken";
import config from "../../config/config.js";

export default class CustomRouter{
 constructor() {
  this.router = Router();
  this.init();
 };

 getRouter() {
  return this.router;
 };

 init() { };

 get(path, policies, ...callbacks) {
  this.router.get(path,
  this.handlePolicies(policies),
  this.generateCustomResponses,
  this.applyCallbacks(callbacks));
 };

 post(path, policies, ...callbacks) {
  this.router.post(path,
  this.handlePolicies(policies),
  this.generateCustomResponses,
  this.applyCallbacks(callbacks));
 };

 put(path, policies, ...callbacks) {
  this.router.put(path,
  this.handlePolicies(policies),
  this.generateCustomResponses,
  this.applyCallbacks(callbacks));
 };

 delete(path, policies, ...callbacks) {
  this.router.delete(path,
  this.handlePolicies(policies),
  this.generateCustomResponses,
  this.applyCallbacks(callbacks));
 };

 handlePolicies = policies => (req, res, next) => {
  if(policies[0] === "") return next();

  const authHeader = req.headers.authorization || req.cookies["jwtCookieToken"];

  if (!authHeader) {
   return res.status(401).send({ error: "User not authenticated of mission token." });
  };

  const token = authHeader.split(" ")[1] || authHeader;

  jwt.verify(token, config.jwtPrivateKey, (error, credentials) => {
   if(error) return res.status(401).send({ error: "Token invalid, Unauthorized!" })

    const user = credentials.user;

    if(!policies.includes(user.role.toUpperCase())) return res.status(403).send({ error: "El usuario no tiene privilegios, revisa tus roles!" });
    req.user = user;

    next();
  });
 };

 generateCustomResponses = (req, res, next) => {
  res.sendSuccess = payload => res.status(200).send({ status: "Success", payload: payload });
  res.sendInternalServerError = error => res.status(500).send({ status: "Error", error });
  res.sendClientError = error => res.status(400).send({ status: "Client error, Bad request from client.", error });
  res.sendUnauthorizedError = error => res.status(401).send({ error: "User not authenticated or missing token." });
  res.sendForbiddenError = error => res.status(403).send({ error: "Token invalid or user with no access, Unauthorized please check your roles!" });

  next();
 };

 applyCallbacks(callbacks) {
  return callbacks.map((callback) => async (...params) => {
   try {
    await callback.apply(this, params);
   } catch (error) {
    console.error(error);
    params[1].status(500).send(error);
   }
  });
 };
};