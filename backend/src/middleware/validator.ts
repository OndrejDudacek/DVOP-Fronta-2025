import { Request, Response, NextFunction, RequestHandler } from "express";
import { Schema } from "joi";

/**
 * Validator Middleware
 * Validates the request body against a Joi schema.
 *
 * @param schema - Joi schema to validate against
 */
const validate = (schema: Schema): RequestHandler => {
	return (req: Request, res: Response, next: NextFunction): void => {
		if (Object.keys(req.body).length === 0) {
			res.status(400).json({ message: "Request body cannot be empty" });
			next();
		}

		const { error } = schema.validate(req.body, { abortEarly: false });
		if (error) {
			res.status(400).json({
				message: error.details
					.map((detail) => detail.message)
					.join(", "),
			});
		} else {
			next();
		}
	};
};

export default validate;
