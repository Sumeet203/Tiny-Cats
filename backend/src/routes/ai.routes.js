"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var ai_controller_ts_1 = require("../controller/ai.controller.ts");
var router = express_1.default.Router();
router.post("/ask", ai_controller_ts_1.askAiController);
exports.default = router;
