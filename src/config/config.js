import { Command } from "commander";
import dotenv from "dotenv";

const program = new Command();

program
 .option("-d", "Variable para debug", false)
 .option("-p <port>", "Puerto del servidor", 8080)
 .option("--persist <mode>", "Modo de persistencia", "mongodb")
 .option("--mode <mode>", "Modo de trabajo", "development")
 .option("-u", "--username <username>", "Nombre de usuario", "No se a declarado ningún usuario")
program.allowUnknownOption(true);

if (process.argv.some(arg => arg.includes("mocha") || arg.includes("test"))) {
 program.parse(["node", "config.js"]); 
} else {
 program.parse(process.argv);
};

const environment = program.opts().mode;

dotenv.config({
 path: environment === "production" ? "./src/config/.env.production" : "./src/config/.env.development"
});

export default {
 port: program.opts().p || process.env.PORT,
 persistence: program.opts().persist,
 mode: environment,
 testing: process.env.HOST_TESTING,
 production: process.env.HOST_PRODUCTION,
 development: process.env.HOST_DEVELOPMENT,
 databaseUrl: process.env.DATABASE_URL,
 gmailAccount: process.env.GMAIL_ACCOUNT,
 gmailAppPassword: process.env.GMAIL_APP_PASSWORD,
 secretSesion: process.env.SECRET_SESSION,
 jwtPrivateKey: process.env.JWT_PRIVATE_KEY,
 githubClientId: process.env.GITHUB_CLIENT_ID,
 githubCallbackUrl: process.env.GITHUB_CALLBACK_URL,
 cookieParserFirma: process.env.COOKIE_PARSER_FIRMA,
 githubClientSecret: process.env.GITHUB_CLIENT_SECRET,
 twilioAccountSID: process.env.TWILIO_ACCOUNT_SID,
 twilioAuthToken: process.env.TWILIO_AUTH_TOKEN,
 twilioSmsNumber: process.env.TWILIO_SMS_NUMBER,
 twilioToSmsNumber: process.env.TWILIO_TO_SMS_NUMBER,
};

process.on("exit", code => {
 console.log("Este código se ejecutará antes de salir del proceso.");
 console.log("Código de salida del proceso: " + code);
});

process.on("uncaughtException", exception => {
 console.log("Esta exception no fue capturada, o controlada.");
 console.log(`Exception no capturada: ${exception}`);
});

process.on("message", message => {
 console.log("Este código se ejecutará cuando reciba un mensaje de otro proceso.");
 console.log(`Mensaje recibido: ${message}`);
});