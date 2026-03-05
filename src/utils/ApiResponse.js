class ApiResponse {
    constructor(statusCode, message = "success", data) {
        this.statusCode = statusCode;
        this.success = statusCode < 400;
        this.message = message;
        // If data is not undefined or null, add it to the response
        if (data !== undefined && data !== null) {
            this.data = data;
        }
    }

    send(res) {
        const { statusCode, ...payload } = this;
        return res.status(statusCode).json(payload);
    }
}

export default ApiResponse;
