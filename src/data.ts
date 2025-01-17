export enum OrderState {
	InProgress,
	ReadyForPickUp,
	Completed,
}

export interface Order {
	id: number;
	number: number;
	description?: string;
	state: OrderState;
	branchId: number;
}

export interface Branch {
	id: number;
	address: string;
}

export let orders: Order[] = [];
export let branches: Branch[] = [];
