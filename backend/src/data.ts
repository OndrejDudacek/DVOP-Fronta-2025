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
 * Array to store orders.
 * @type {Order[]}
 */
export let orders: Order[] = [];

/**
 * Array to store branches.
 * @type {Branch[]}
 */
export let branches: Branch[] = [
	{
		id: 1738770112482,
		address: "brno",
	},
];
