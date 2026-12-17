"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var catSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: true
    },
    breed: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    lifeSpan: {
        type: Number,
        default: 1
    },
    energyLevel: {
        type: String,
        required: true
    },
    kidsFriendly: {
        type: Boolean,
        default: true,
    },
    appartmentFriendly: {
        type: Boolean,
        daefault: true
    },
    image: String,
    color: String
}, { timestamps: true });
var CatModel = mongoose_1.default.model("Cat", catSchema);
exports.default = CatModel;
