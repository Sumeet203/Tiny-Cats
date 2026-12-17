"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var aiRecommend_controller_ts_1 = require("../controller/aiRecommend.controller.ts");
var router = express_1.default.Router();
router.post("/aiRecommend", aiRecommend_controller_ts_1.aiRecomendationController);
exports.default = router;
