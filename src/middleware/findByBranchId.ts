import { Order, orders } from "../data";

const findByBranchId = (branchId: number) => {
	const ordersInBranch: Order[] = orders.filter(order => order.branchId === branchId);
	return ordersInBranch;
};

export default findByBranchId;