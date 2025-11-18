// Extend the Express Request interface to include 'user'

import { JwtPayload } from './jwt'; // Assuming jwt.d.ts is in the same directory

declare global {
  namespace Express {
    // This interface merges with the existing Express.Request interface
    interface Request {
      user: JwtPayload; 
    }
  }
}