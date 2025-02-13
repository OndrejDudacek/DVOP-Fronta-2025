<template>
	<!-- Display order details if the order object is provided -->
	<li v-if="order" :class="orderState">
		<h2>{{ order.number }}</h2>
		<p>{{ orderDescription }}</p>
		<!-- Dropdown to change the order state -->
		<select name="orderState" v-model="order.state" @change="editOrder">
			<option value="0">InProgress</option>
			<option value="1">ReadyForPickUp</option>
			<option value="2">Completed</option>
		</select>
		<section>
			<!-- Button to delete the order -->
			<Button @click="deleteOrder()">Delete 🗑️</Button>
		</section>
	</li>
</template>

<script lang="ts">
import Button from "./Button.vue";
import { OrderState } from "@/App.vue";
import type { OrderDTO } from "@/App.vue";

export default {
	name: "Order",
	props: {
		// The order object passed as a prop
		order: {
			type: Object as () => OrderDTO,
			required: true,
		},
	},
	methods: {
		// Set the background color of the order item based on its state
		setBackgroundColor() {
			const element = this.$el as HTMLElement;
			if (element.classList.contains("InProgress")) {
				element.style.backgroundColor = "#ffc0007a";
			} else if (element.classList.contains("ReadyForPickUp")) {
				element.style.backgroundColor = "#0000ff7a";
			} else if (element.classList.contains("Completed")) {
				element.style.backgroundColor = "#00ff137a";
			}
		},
		// Emit an edit event to the parent component with the updated order
		editOrder() {
			this.$emit("edit", this.order);
		},
		// Emit a delete event to the parent component
		deleteOrder() {
			this.$emit("delete");
		},
	},
	computed: {
		// Compute the order state as a string based on the enum value
		orderState(): string {
			if (!this.order) return "";
			return OrderState[this.order.state];
		},
		// Compute the order description or return a default value if not provided
		orderDescription(): string {
			if (!this.order || !this.order.description) return "-";
			return this.order.description;
		},
	},
	mounted() {
		// Set the background color when the component is mounted
		this.setBackgroundColor();
	},
	updated() {
		// Update the background color when the component is updated
		this.setBackgroundColor();
	},
	components: {
		Button,
	},
};
</script>

<style scoped>
li {
	display: grid;
	grid-template-columns: 2fr 4fr 2fr 1fr;
	justify-content: space-between;
	align-items: center;
	gap: 2rem;
	width: 100%;
	height: 2rem;
	padding: 0 2rem;
	border-radius: 6px;
}

p {
	max-width: 100%;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
}

section {
	display: flex;
	gap: 1rem;
}

select {
	justify-self: end;
	width: min-content;
	cursor: pointer;
}
</style>
