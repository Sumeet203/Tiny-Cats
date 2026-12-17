"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiRecommendService = void 0;
var cat_service_ts_1 = require("./cat.service.ts");
var gemini_service_ts_1 = require("./gemini.service.ts");
var aiRecommendService = function (kidsFriendly, apartmentFriendly) { return __awaiter(void 0, void 0, void 0, function () {
    var matchCatsFromDb, prompt, aiResponse;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, cat_service_ts_1.recommandSevice)(kidsFriendly, apartmentFriendly)];
            case 1:
                matchCatsFromDb = _a.sent();
                prompt = "\n  You are an expert Cat Breed Consultant with deep knowledge of cat breeds, behavior, temperament, care requirements, health, family compatibility, and apartment suitability.\n  \n  Your task is to recommend and compare the most suitable cat breeds based on the user's preferences.\n  \n  User Preferences:\n  - Kids Friendly: ".concat(kidsFriendly, "\n  - Apartment Friendly: ").concat(apartmentFriendly, "\n  \n  Instructions:\n  1. Analyze the user's preferences carefully.\n  2. Recommend the top 5 most suitable cat breeds.\n  3. Compare the breeds based on:\n     - Temperament\n     - Energy Level\n     - Kid Friendliness\n     - Apartment Suitability\n     - Grooming Needs\n     - Intelligence\n     - Affection Level\n     - Life Span\n  4. Explain the pros and cons of each breed.\n  5. Rank the breeds from best match to least suitable match.\n  6. Provide a final recommendation explaining why the #1 breed is the best choice.\n  7. Keep the response informative, professional, and easy to understand.\n  8. Use clear headings and bullet points.\n  9. Do not include fictional information.\n  10. If no breed perfectly matches the requirements, explain the trade-offs.\n  \n  Response Format:\n  \n  # Best Cat Breed Matches\n  \n  ## 1. Breed Name\n  Match Score: XX/100\n  \n  ### Why It Matches\n  ...\n  \n  ### Pros\n  - ...\n  - ...\n  \n  ### Cons\n  - ...\n  - ...\n  \n  ### Key Characteristics\n  - Energy Level:\n  - Affection Level:\n  - Grooming:\n  - Life Span:\n  - Kids Friendly:\n  - Apartment Friendly:\n  \n  ---\n  \n  (Repeat for remaining breeds)\n  \n  # Final Recommendation\n  Explain which breed is the best overall choice and why.\n  ");
                return [4 /*yield*/, (0, gemini_service_ts_1.generateAiResponse)(prompt)];
            case 2:
                aiResponse = _a.sent();
                return [2 /*return*/, aiResponse];
        }
    });
}); };
exports.aiRecommendService = aiRecommendService;
