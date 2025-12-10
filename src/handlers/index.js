import { Router } from "express";
import User_Router from "./user.js";
import Auth_ROUTER from "./auth.js";

const HANDLERS = Router();
HANDLERS.use("/users", User_Router);
HANDLERS.use("/auth", Auth_ROUTER);

export default HANDLERS;
