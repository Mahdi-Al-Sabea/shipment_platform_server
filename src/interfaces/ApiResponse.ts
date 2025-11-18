interface ApiResponse<T> {
    success: true,
    message: string,
    data: T;
    statusCode: number,
}

export default ApiResponse;