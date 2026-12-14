import express from "express"
import { aiRecomendationController } from "../controller/aiRecommend.controller.ts";
const router = express.Router();

router.post("/aiRecommend",aiRecomendationController);

export default router;  