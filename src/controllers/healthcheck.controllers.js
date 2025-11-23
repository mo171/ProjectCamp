import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";

// const healtCheck = (req, res) => {
//     try {
//         const response = new ApiResponse(200, null, "API is healthy");
//         res.status(response.statusCode).json(response);
//     } catch (error) {
//         const response = new ApiResponse(500, null, "Internal Server Error");
//         res.status(response.statusCode).json(response);
//     }
// }

const healthCheck = asyncHandler(async (req, res) => {
    const response = new ApiResponse(200, null, "API is healthy");
    res.status(response.statusCode).json(response);
} );


export { healthCheck }  