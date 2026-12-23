import { Router } from "express";
import AdsController from "../controllers/AdsController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = Router();

router.get("/ads", AdsController.GetAll);
router.get("/ads/:id", AdsController.GetOne);
router.post("/ads", auth.authUser, AdsController.Create);
router.patch("/ads/:id", auth.authUser, admin.checkAdmin, AdsController.Update);
router.delete("/ads/:id", auth.authUser, admin.checkAdmin, AdsController.Delete);

export default router;