import type { Request, Response } from "express";
import {createCatService, getAllCatsService, getSingleCatService, recommandSevice, searchCatService} from "../services/cat.service.ts";

export const createCatController = async (req:Request, res : Response) => {
    const result = await createCatService(req.body);
    return res.status(201).json({
        success : true,
        message : "Cat Created",
        data : result
    })
}

export const getAllCatsController = async (req : Request, res : Response) => {
    let result = await getAllCatsService();
    return res.status(201).json({
        success : true,
        message : "Cats Fetched",
        data : result
    })
};

export const getSingleCatController = async (req : Request, res : Response) => {
    const id = req.params.id as string;
    let result = await getSingleCatService(id);
    return res.status(201).json({
        success : true,
        message : "Cat fetched",
        data : result
    })
};

export const searchCatController = async (req : Request, res : Response) => {
    let query = req.query.q as string;
    let result = await searchCatService(query);
    return res.status(201).json({
        success : true,
        message : "Cat fetched",
        data : result
    })
};

export const recommandCatsController = async (req:Request, res:Response) => {
    const {kidsFriendly, appartmentFriendly}= req.body;
    const result = await recommandSevice(kidsFriendly, appartmentFriendly);
    return res.status(200).json({
        success : true,
        message :"Cat Fetched",
        data : result
    });
}