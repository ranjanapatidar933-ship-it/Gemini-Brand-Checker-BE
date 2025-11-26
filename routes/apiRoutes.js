import express from "express";
import { checkBrandMatch } from "../controllers/brandController.js";

const router = express.Router();

router.post('/check', checkBrandMatch);

export default router;
