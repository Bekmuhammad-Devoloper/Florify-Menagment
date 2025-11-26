import { CustomError } from "./customError.js";
import mongoose from "mongoose";


function validMongoID(id) {
    if (!id) {
        throw new CustomError(400, "ID is required");
    }
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new CustomError(400, "Invalid MongoDB ID");
    }
}

export { validMongoID };