"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var dotenv_1 = require("dotenv");
dotenv_1.default.config();
var app_ts_1 = require("./app.ts");
var db_ts_1 = require("./config/db.ts");
(0, db_ts_1.connectDB)();
var port = process.env.PORT;
app_ts_1.default.listen(port, function () {
    console.log("Server is running on port ".concat(port));
});
