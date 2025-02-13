import { CustomHelpers } from "joi";
import { branches } from "../data";

/**
 * Custom Joi validation function to check if a branch ID exists.
 * @param value - The branch ID to validate.
 * @param helpers - Joi custom helpers.
 * @returns The validated branch ID if it exists, otherwise throws an error.
 */
const branchIdExists = (value: number, helpers: CustomHelpers) => {
	const branchExists = branches.some((branch) => branch.id === value);
	if (!branchExists) {
		return helpers.error("any.invalid");
	}
	return value;
};

export default branchIdExists;
