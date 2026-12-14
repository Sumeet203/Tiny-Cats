import type { Request, Response } from "express";
import { aiRecommendService } from "../services/aiRecommend.service.ts";


export const aiRecomendationController = async (req : Request,res : Response) => {
    console.log(req.body);
    let {kidsFriendly,appartmentFriendly} = req.body;
    let result = await aiRecommendService(kidsFriendly,appartmentFriendly);
    return res.status(200).json({
        success : true,
        count : result?.length || 0,
        data : result
    });
};