import { ResData } from "./resData.js";


async function errorHandler(err, req, res, next) {
    try {
        const statusCode = err.statusCode || 500;
        const message = err.message || 'Internal Server Error';
        const response=new ResData(statusCode,message,null);
        res.status(statusCode).json(response);
    } catch (error) {
        next(error);
    }
}

export { errorHandler };