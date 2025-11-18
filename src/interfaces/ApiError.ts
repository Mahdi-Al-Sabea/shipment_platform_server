interface ApiError<T> {
    success: false,
    message: string,
    statusCode: number,
    errors?: T[];
}


export default ApiError;