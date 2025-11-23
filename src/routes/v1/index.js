import { Router } from "express";
import controllers from "../../controllers/index.js";
import airplaneRoutes from "./airplane-route.js";

const router = Router();

router.get("/info", controllers.infoController);
router.use("/airplanes", airplaneRoutes);

export default router;
