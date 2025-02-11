<template>
	<header>
		<h1>
			Brach: <u>{{ branchAddress }}</u>
		</h1>
		<div>
			<input type="text" v-model="branchId" />
			<Button class="fetch" @click="fetchData">Fetch Data 📥</Button>
		</div>
		<div>
			<Button @click="">&plus; </Button>
			<Button @click="">&plus; 🏢</Button>
		</div>
	</header>

	<main>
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

export const apiUrl = "http://localhost:3000/api/v1/";

export default {
	data() {
		return {
			branchAddress: "",
			branchId: "1738770112482",
			orders: [] as OrderDTO[],
			currentOrder: {} as OrderDTO,
		};
	},
	methods: {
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
					alert("No orders to load.");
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
				console.error("Error deleting order:", error);
			}
		},

		async createOrder() {},
		async createBranch() {},
	},
	components: {
		Button,
		Order,
	},
};
</script>
