import CatModel from "../models/cat.model.ts"

// Create Service
export const createCatService = async (payload : object) => {
    return await CatModel.create(payload);
};

// GetALL Cats Service
export const getAllCatsService = async() => {
    return await CatModel.find();
};

// Get single cat service
export const getSingleCatService = async(id:string) =>{
    return await CatModel.findById(id);
}

// Search cat service

export const searchCatService = async (query : string) =>{
    return await CatModel.find({
        $or: [
            {
                name : {
                    $regex : query,
                    $options : "i",
                }
            },
            {
                breed : {
                    $regex : query,
                    $options : "i",
                }
            }
        ]
    })
}

// recommand Service
export const recommandSevice = async (kidsFriendly:boolean , appartmentFriendly : boolean) => {
    return await CatModel.find({
        kidsFriendly,
        appartmentFriendly,
    })
}