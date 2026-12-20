import axios from "axios";

export const recommendCatsTool = async (
    kidsFriendly: boolean,
    apartmentFriendly: boolean
) => {
    const res = await axios.post(
        "http://127.0.0.1:3000/api/cats/recommand",
        {
            kidsFriendly,
            // Keep this key if your backend expects this spelling:
            appartmentFriendly: apartmentFriendly
        },
        {
            proxy: false,
            timeout: 10000
        }
    );

    return res.data;
};

export const getAllCatsTool = async () => {
    const res = await axios.get(
        "http://127.0.0.1:3000/api/cats"
    );
    return res.data;
};