import  express  from "express";
import { getMe } from "../controller/meController.js";

export const meRouter = express.Router();

meRouter.get("/", getMe);