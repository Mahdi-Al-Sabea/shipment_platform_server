import sendError from "../helpers/sendError";
import sendResponse from "../helpers/sendResponse";
import { Request, Response } from "express";


const getUser =async (req: Request, res: Response) => {
    return sendResponse(res,200,"User is authenticated",{user: req.user});
};




export default { getUser };
        
