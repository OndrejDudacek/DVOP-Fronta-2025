// wirte mi a logger middleware and document it
import { Request, Response, NextFunction } from "express";

/**
 * Logger Middleware
 * Logs HTTP requests to a file and console.
 *
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next middleware function
 */
const logger = (req: Request, res: Response, next: NextFunction) => {
	const date = new Date().toLocaleString();
	const method = req.method;
	const url = req.url;
	const host = req.hostname;

	// ANSI escape codes for styling
	const reset = "\x1b[0m";
	const bright = "\x1b[1m";
	const dim = "\x1b[2m";
	const fgGreen = "\x1b[32m";
	const fgCyan = "\x1b[36m";

	console.log(
		`${fgGreen}${date}${reset}: ${bright}${fgCyan}${method} ${reset}${fgCyan}${url}${reset} from ${dim}${host}${reset}`
	);

	next();
};

export default logger;
