import { Request, Response, NextFunction } from "express";
import jwt, { TokenExpiredError } from "jsonwebtoken";
import dotenv from "dotenv";

// Import your custom helper functions
import sendError from "../helpers/sendError";

// Import the custom payload interface
import { JwtPayload } from '../types/jwt'; 

dotenv.config();

// 🚨 BEST PRACTICE: Check for secret at module load time
//const JWT_SECRET = process.env.JWT_SECRET;
const JWT_SECRET = '12312';

if (!JWT_SECRET) {
    // This will prevent the server from starting if the critical secret is missing.
    throw new Error("FATAL ERROR: JWT_SECRET environment variable is not set.");
}

/**
 * Middleware to verify a JWT provided in the Authorization header.
 * Attaches the decoded user payload to req.user.
 */
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
    // 1. Extract Token
    const authHeader = req.headers.authorization;
    // Format is typically "Bearer <token>"
    const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : undefined;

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