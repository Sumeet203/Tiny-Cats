import express from "express";
import { createCatController, getSingleCatController, searchCatController,getAllCatsController, recommandCatsController } from "../controller/cat.controller.ts";
const router = express.Router();

router.post("/create",createCatController);
router.get("/search/all",searchCatController);
router.get("/",getAllCatsController);
router.get("/:id",getSingleCatController);
router.post("/recommand",recommandCatsController);

export default router;