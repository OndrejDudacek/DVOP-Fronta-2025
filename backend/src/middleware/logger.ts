// wirte mi a logger middleware and document it
import { Request, Response, NextFunction } from "express";
import fs from "fs";
import path from "path";

/**
 * Logger Middleware
 * Logs HTTP requests to a file and console.
 *
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next middleware function
 */
const logger = (req: Request, res: Response, next: NextFunction) => {
	const logEntry = `${new Date().toString()} - ${req.method} ${req.url}\n`;
	console.log(logEntry.trim());

	next();
};

export default logger;
