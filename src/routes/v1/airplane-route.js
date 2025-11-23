import { Router } from "express";
import controllers from "../../controllers/index.js";

const router = Router();

router.post("/", controllers.createAirplaneController);

export default router;
