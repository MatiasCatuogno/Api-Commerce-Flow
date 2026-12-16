import twilio from "twilio";
import config from "../config/config.js"

const twilioClient = twilio(config.twilioAccountSID, config.twilioAuthToken);
const twilioSMSOptions = {
 accountSid: config.twilioAccountSID,
 authToken: config.twilioAuthToken,
 from: config.twilioSmsNumber,
 to: config.twilioToSmsNumber,
 body: "Esto es un mensaje SMS de prueba usando Twilio.",
};

export const sendSMS = async (req, res, next) => {
 try {
  const result = await twilioClient.messages.create(twilioSMSOptions);
  req.logger.info("SMS enviado correctamente:", result.sid);
  res.send({ message: "Success!", payload: result });
 } catch (error) {
  next(error);
 };
};