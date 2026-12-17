"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var cat_routes_ts_1 = require("./routes/cat.routes.ts");
var ai_routes_ts_1 = require("./routes/ai.routes.ts");
var aiRecommend_route_ts_1 = require("./routes/aiRecommend.route.ts");
var app = (0, express_1.default)();
app.use(express_1.default.json());
app.get("/", function (req, res) {
    res.send({
        success: true,
        message: "Tiny cat backend is running"
    });
});
app.use("/api/cats", cat_routes_ts_1.default);
app.use("/api/ai", ai_routes_ts_1.default);
app.use("/api/ai", aiRecommend_route_ts_1.default);
exports.default = app;
