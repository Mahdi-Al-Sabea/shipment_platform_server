import { Request, Response, NextFunction } from "express";
import jwt, { TokenExpiredError } from "jsonwebtoken";
import dotenv from "dotenv";
import sendError from "../helpers/sendError";
import { JwtPayload } from '../types/jwt'; 

const JWT_SECRET = process.env.JWT_SECRET;


const authenticateToken = (req: Request, res: Response, next: NextFunction) => {

    const authHeader = req.headers.authorization;
    const token = req.cookies.token ;

    if (!token) {
        // Token is missing
        return sendError(res, 401, 'Access denied. Token missing or invalid format.', {});
    }

    // 2. Verify Token
    try {
        // JWT_SECRET is guaranteed to be a string due to the check above.
        // We cast the result to our custom JwtPayload interface.
        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
        
        // 3. Attach User Data (The Express Best Practice)
        req.user = decoded; 
        
        // 4. Proceed to the next middleware/route handler
        next();
        
    } catch (error: any) {
        // Handle specific JWT verification errors

        if (error instanceof TokenExpiredError) {
            return sendError(res, 401, 'Access denied. Token has expired.', {});
        }

        // Handle generic signature verification failure
        return sendError(res, 403, 'Access denied. Invalid token.', {});
    }
};

export default authenticateToken;