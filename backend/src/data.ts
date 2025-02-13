import Joi, { number } from "joi";
import branchIdExists from "./middleware/branchIdExists";

/**
 * Enum representing the state of an order.
 * @enum {number}
 */
export enum OrderState {
	InProgress,
	ReadyForPickUp,
	Completed,
}

/**
 * Interface representing an order.
 * @interface
 */
export interface Order {
	/** The unique identifier for the order. */
	id: number;
	/** The order number. */
	number: number;
	/** The description of the order. */
	description?: string;
	/** The state of the order. */
	state: OrderState;
	/** The ID of the branch associated with the order. */
	branchId: number;
}

/**
 * Joi schema for validating an order when creating.
 * @type {Joi.ObjectSchema}
 */
export const CreateOrderSchema = Joi.object({
	number: Joi.number().integer().optional(),
	description: Joi.string().max(300).optional(),
	state: Joi.valid(...Object.values(OrderState)).required(),
	branchId: Joi.number()
		.required()
		.custom(branchIdExists, "Check, if branch with the id exists"),
});

/**
 * Joi schema for validating an order when updating.
 * @type {Joi.ObjectSchema}
 */
export const UpdateOrderSchema = Joi.object({
	number: Joi.number().integer().optional(),
	description: Joi.string().max(300).optional(),
	state: Joi.valid(...Object.values(OrderState)).optional(),
	branchId: Joi.number()
		.optional()
		.custom(branchIdExists, "Check, if branch with the id exists"),
});

/**
 * Interface representing a branch.
 * @interface
 */
export interface Branch {
	/** The unique identifier for the branch. */
	id: number;
	/** The address of the branch. */
	address: string;
}

/**
 * Joi schema for validating a branch when creating.
 * @type {Joi.ObjectSchema}
 */
export const CreateBranchSchema = Joi.object({
	address: Joi.string().required().max(200),
});

/**
 * Joi schema for validating a branch when updating.
 * @type {Joi.ObjectSchema}
 */
export const UpdateBranchSchema = Joi.object({
	address: Joi.string().optional().max(200),
});

/**
 * Array to store orders.
 * @type {Order[]}
 */
export let orders: Order[] = [];

/**
 * Array to store branches.
 * @type {Branch[]}
 */
export let branches: Branch[] = [];
