import ApiResponse from "../interfaces/ApiResponse";
import { Response } from "express";

function sendResponse<T>(
  res: Response,
  statusCode: number,
  message: string,
  data: T
) {
  const response: ApiResponse<T> = {
    success: true,
    message,
    data,
    statusCode,
  };

  return res.status(statusCode).json(response);
}

export default sendResponse;