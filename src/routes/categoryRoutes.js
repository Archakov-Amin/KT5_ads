import { Router } from "express";
import CategoryController from "../controllers/CategoryController.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = Router();

router.get("/categories", CategoryController.GetAll);
router.get("/categories/:id", CategoryController.GetOne);
router.post("/categories", auth.authUser, admin.checkAdmin, CategoryController.Create);
router.put("/categories/:id", auth.authUser, admin.checkAdmin, CategoryController.Update);
router.delete("/categories/:id", auth.authUser, admin.checkAdmin, CategoryController.Delete);

export default router;