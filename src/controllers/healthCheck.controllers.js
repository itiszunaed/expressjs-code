import { ApiResponse } from "../utils/api-response.js";

const healthCheck = async (req, res) => {
 return await res
   .status(200)
   .json(new ApiResponse(200, { message: "Server is running successfully" }));
};

export { healthCheck };
