// Define the data structure of the verified token payload
export interface JwtPayload {
    id: number;
    email: string;
    // Add any other standard claims or user-specific data you sign into the token
}