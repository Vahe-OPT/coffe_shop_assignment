import { Router } from "express";
import { getCoffeeById } from "../controllers/coffee.controller.js";
import { checkAdminPassword } from "../middleware/checkAdminPassword.js";
import { checkPremium } from "../middleware/checkPremium.js";
import {
  clearAllCoffee,
  createCoffee,
  deleteCoffee,
  getMenu,
  replaceCoffee,
} from "../controllers/coffee.controller.js";
import { updateCoffee } from "../controllers/coffee.controller.js";

const router = Router();

router.get("/", getMenu);
router.post("/clear-all", checkAdminPassword, clearAllCoffee);
router.get("/:id", getCoffeeById);
router.post("/", checkPremium, createCoffee);
router.put("/:id", checkPremium, replaceCoffee);
router.patch("/:id", checkPremium, updateCoffee);
router.delete("/:id", deleteCoffee);

export default router;
