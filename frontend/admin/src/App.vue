<template>
	<header>
		<h1>Brach: <u>{{ branchAddress }}</u></h1>
		<div>
			<input type="text" v-model="branchId" />
			<Button @click="fetchData">Fetch Data</Button>
		</div>
		<Button @click="">&plus;</Button>
	</header>

	<main>
    <ul>
      <Order v-for="order, i in orders" :key="i" :order="order"/>
    </ul>
  </main>
</template>

<script lang="ts">
import Button from "@/components/Button.vue";
import Order from "@/components/Order.vue";

interface OrderDTO {
	id: number;
	number: number;
	description?: string;
	state: OrderState;
	branchId: number;
}

const apiUrl = "http://localhost:3000/api/v1/";

export default {
	data() {
		return {
			branchAddress: "",
			branchId: "1738770112482",
			orders: [] as OrderDTO[],
		};
	},
	methods: {
		async fetchData() {
			const resBranch = await fetch(`${apiUrl}branch/${this.branchId}`);
			const dataBranch = (await resBranch.json()).data;
			console.log(dataBranch);
			this.branchAddress = dataBranch.address;

			const resOrders = await fetch(
				`${apiUrl}branch/${this.branchId}/order`
			);
			const dataOrders = (await resOrders.json()).orders;
			console.log(dataOrders);
			this.orders = dataOrders;
		},
	},
	components: {
		Button,
		Order,
	},
};
</script>
