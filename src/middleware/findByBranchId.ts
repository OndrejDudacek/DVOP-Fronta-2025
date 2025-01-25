import { Order, orders } from "../data";

/**
 * Finds orders by branch ID.
 *
 * @param {number} branchId - The ID of the branch.
 * @returns {Order[]} An array of orders that belong to the specified branch.
 */
const findByBranchId = (branchId: number): Order[] => {
	const ordersInBranch: Order[] = orders.filter(
		(order) => order.branchId === branchId
	);
	return ordersInBranch;
};

export default findByBranchId;
