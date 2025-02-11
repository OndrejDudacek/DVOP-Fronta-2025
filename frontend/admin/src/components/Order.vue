<template>
	<li v-if="order" :class="orderState">
		<h2>{{ order.number }}</h2>
		<p>{{ orderDescription }}</p>
		<select name="orderState" v-model="order.state" @change="editOrder">
			<option value="0">InProgress</option>
			<option value="1">ReadyForPickUp</option>
			<option value="2">Completed</option>
		</select>
		<section>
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
		order: {
			type: Object as () => OrderDTO,
			required: true,
		},
	},
	methods: {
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
		editOrder() {
			this.$emit("edit", this.order);
		},
		deleteOrder() {
			this.$emit("delete");
		},
	},
	computed: {
		orderState(): string {
			if (!this.order) return "";
			return OrderState[this.order.state];
		},
		orderDescription(): string {
			if (!this.order || !this.order.description) return "-";
			return this.order.description;
		},
	},
	mounted() {
		this.setBackgroundColor();
	},
	updated() {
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
