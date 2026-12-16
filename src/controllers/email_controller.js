import colors from "colors";
import nodemailer from "nodemailer";
import __dirname from "../utils/utils.js";
import config from "../config/config.js";
import { CustomError } from "../errors/CustomError.js";
import { errorDictionary } from "../errors/errorDictionary.js";

const transporter = nodemailer.createTransport({
 service: "gmail",
 port: 587,
 auth: {
  user: config.gmailAccount,
  pass: config.gmailAppPassword,
 }
});

transporter.verify(function(error, success) {
 if (error) {
  console.log(error);
 } else {
  console.log("!Server is ready to take our messages".yellow);
 };
});

const mailOptions = {
 from: "Ale-Wyne" + config.gmailAccount, to: config.gmailAccount,
 subject: "Envíando mail con Nodemailer",
 html: "<h1>{{Mail enviado con NodeMailer}}</h1>",
 attachments: [],
};

const mailOptionsWithAttachments = {
 from: "Ale-Wyne" + config.gmailAccount, to: config.gmailAccount, subject: "{{Mail enviado con NodeMailer}}",
 html: `
  <div>
   <h1>Envíando mail con Nodemailer</h1>
   <p>Ahora usando imagenes: </p>
   <img src="cid:logo">
  </div>`,
 attachments: [{
  filename: "Meme de Programacion",
  path: __dirname + "/public/assets/logo.png",
  cid: "logo"
 }]
};

export const sendEmail = (req, res, next) => {
 try {
  let result = transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
   throw new CustomError("EMAIL_COULDNT_BE_SENT", errorDictionary.EMAIL_COULDNT_BE_SENT);
  };

   req.logger.info("Meesage sent: %s", info.messageId);
   res.send({ message: "Success!", payload: info });
  });
 } catch (error) {
  next(error);
 };
};

export const sendEmailWithAttachments = (req, res, next) => {
 try {
  let result = transporter.sendMail(mailOptionsWithAttachments, (error, info) => {
   if (error) {
    throw new CustomError("EMAIL_COULDNT_BE_SENT", errorDictionary.EMAIL_COULDNT_BE_SENT);
   };

   req.logger.info("Meesage sent: %s", info.messageId);
   res.send({ message: "Success!", paylaod: info });
  });
 } catch (error) {
  next(error);
 };
};