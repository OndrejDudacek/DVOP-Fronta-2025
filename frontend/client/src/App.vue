<template>
	<h1>
		Branch: <u>{{ branchAddress }}</u>
	</h1>
	<div class="intervalProgressBarContainer">
		<div class="intervalProgressBar"></div>
	</div>
	<!-- List of orders -->
	<ul>
		<Order v-for="(order, i) in orders" :key="i" :order="order" />
	</ul>
</template>

<script lang="ts">
import Order from "./components/Order.vue";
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

const apiUrl = "http://localhost:3000/api/v1/";

export default {
	components: {
		Order,
	},
	data() {
		return {
			branchAddress: "",
			branchId: "",
			orders: [] as OrderDTO[],
		};
	},
	methods: {
		// Get branch ID from URL parameters
		getBranchIdFromUrl() {
			const params = new URLSearchParams(window.location.search);
			return params.get("branchId") || "";
		},
		// Fetch branch and order data from the API
		async fetchData() {
			this.branchId = this.getBranchIdFromUrl();
			if (!this.branchId) {
				alert("Branch ID is missing in the URL.");
				return;
			}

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
	},
	mounted() {
		// Fetch data when the component is mounted and set an interval to refresh the data every 5 seconds
		this.fetchData();
		setInterval(() => {
			this.fetchData();
			const progressBar: HTMLElement | null = document.querySelector(
				".intervalProgressBar"
			);
			if (progressBar) {
				const animation = progressBar.animate(
					[{ width: "0%" }, { width: "100%" }],
					{
						duration: 5000,
					}
				);

				animation.addEventListener("finish", () => {
					progressBar.style.width = "0%";
				});
			}
		}, 5000);
	},
};
</script>
