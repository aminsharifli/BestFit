import express from "express";
import { listSports, getSport, sportCraete, sportUpdate, sportDelete } from "../controller/eventsController.js";
import { validateEvent } from "../middleware/validateEvent.js";
import { patchValidateEvents } from "../middleware/patchValidateEvents.js";

export const eventsRouter = express.Router();

eventsRouter.get("/", listSports)
eventsRouter.get("/:id", getSport)
eventsRouter.post("/",validateEvent, sportCraete)
eventsRouter.patch("/:id",patchValidateEvents, sportUpdate)
eventsRouter.delete("/:id", sportDelete)