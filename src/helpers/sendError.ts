import ApiError from "../interfaces/ApiError";
import { Response } from "express";

function sendError<T>(response: Response,statusCode:number,message:string,errors:T) {
    const errorResponse:ApiError<T>={
        success:false,
        message,
        statusCode,
        errors:[errors]
    };


    return response.status(statusCode).json(errorResponse);
}

export default sendError;



