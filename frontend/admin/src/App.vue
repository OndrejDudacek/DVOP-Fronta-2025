<template>
	<header>
		<h1>
			Branch: <u>{{ branchAddress }}</u>
		</h1>
		<div>
			<input type="text" v-model="branchId" />
			<!-- Button to fetch data from the API -->
			<Button class="fetch" @click="fetchData">Fetch Data 📥</Button>
		</div>
		<!-- Link to navigate to the create forms section -->
		<Button><a href="#createForms">+ ✉️ / 🏢</a></Button>
	</header>

	<main>
		<!-- List of orders -->
		<ul>
			<Order
				v-for="(order, i) in orders"
				:key="i"
				:order="order"
				@delete="deleteOrder(order.id)"
				@edit="editOrder(order)"
			/>
		</ul>
	</main>

	<footer id="createForms">
		<!-- Form to create a new order -->
		<article>
			<input
				type="number"
				v-model="newOrder.number"
				placeholder="Number"
			/>
			<input
				type="text"
				v-model="newOrder.description"
				placeholder="Description"
			/>
			<select v-model="newOrder.state">
				<option value="0" selected>InProgress</option>
				<option value="1">ReadyForPickUp</option>
				<option value="2">Completed</option>
			</select>
			<Button @click="createOrder">Create order ✉️</Button>
		</article>
		<!-- Form to create a new branch -->
		<article>
			<input
				type="text"
				v-model="newBranch.address"
				placeholder="Branch Address"
			/>
			<Button @click="createBranch">Create branch 🏢</Button>
		</article>
	</footer>
</template>

<script lang="ts">
import Button from "@/components/Button.vue";
import Order from "@/components/Order.vue";

export enum OrderState {
	InProgress,
	ReadyForPickUp,
	Completed,
}

export interface OrderDTO {
	id: number;
	number: number;
	description?: string;
	state: OrderState;
	branchId: number;
}

interface BranchDTO {
	id: number;
	address: string;
}

export const apiUrl = "http://localhost:3000/api/v1/";

export default {
	data() {
		return {
			branchAddress: "",
			branchId: "",
			orders: [] as OrderDTO[],
			newOrder: {
				number: 0,
				description: "",
				state: OrderState.InProgress,
				branchId: 0,
			} as OrderDTO,
			newBranch: {} as BranchDTO,
		};
	},
	methods: {
		// Fetch branch and order data from the API
		async fetchData() {
			try {
				const resBranch = await fetch(
					`${apiUrl}branch/${this.branchId}`
				);
				const dataBranch = (await resBranch.json()).data;
				this.branchAddress = dataBranch.address;

				const resOrders = await fetch(
					`${apiUrl}branch/${this.branchId}/order`
				);
				const dataOrders = (await resOrders.json()).orders;
				if (!dataOrders) {
				}
				this.orders = dataOrders;

				const fetchButton = document.querySelector("button.fetch");
				fetchButton?.classList.add("fetched");
				setTimeout(() => {
					fetchButton?.classList.remove("fetched");
				}, 1000);
			} catch (error) {
				console.log("Data couldn't be fetched:" + error);
			}
		},

		// Delete an order by its ID
		async deleteOrder(id: number) {
			try {
				const res = await fetch(`${apiUrl}order/${id}`, {
					method: "DELETE",
				});
				if (!res.ok) throw new Error("Failed to delete order");
				this.fetchData();
			} catch (error) {
				console.error("Error deleting order:", error);
			}
		},

		// Edit an existing order
		async editOrder(editOrder: OrderDTO) {
			try {
				const res = await fetch(`${apiUrl}order/${editOrder.id}`, {
					method: "PATCH",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify(editOrder),
				});
				if (!res.ok) throw new Error("Failed to update order");
				this.fetchData();
			} catch (error) {
				console.error("Error updating order:", error);
			}
		},

		// Create a new order
		async createOrder() {
			this.newOrder.branchId = parseInt(this.branchId);
			const { id, ...orderData } = this.newOrder;

			if (orderData.number === undefined) {
				alert("Order number is required.");
				return;
			}

			try {
				const res = await fetch(`${apiUrl}order/`, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify(orderData),
				});
				if (!res.ok) throw new Error("Failed to create order");
				await this.fetchData();
				window.location.hash = "";
				window.location.hash = "#createForms";
			} catch (error) {
				console.error("Error creating order:", error);
			}
		},

		// Create a new branch
		async createBranch() {
			if (!this.newBranch.address) {
				alert("Branch address is required.");
				return;
			}

			try {
				const res = await fetch(`${apiUrl}branch/`, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify(this.newBranch),
				});
				if (!res.ok) throw new Error("Failed to create branch");
				const newBranchId = (await res.json()).newBranch.id;
				alert(`New branch created with id: ${newBranchId}`);
			} catch (error) {
				console.error("Error creating branch:", error);
			}
		},
	},

	mounted() {
		// Fetch data when the component is mounted and set an interval to refresh the data every 5 seconds
		this.fetchData();
		setInterval(() => {
			this.fetchData();
		}, 5000);
	},

	components: {
		Button,
		Order,
	},
};
</script>
