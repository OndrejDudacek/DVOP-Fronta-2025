<template>
	<article>
		<h2>Edit order: {{ $props.order.number }}</h2>
		<input type="text" v-model="$props.order.number" />
		<input type="text" v-model="$props.order.description" />
		<select name="orderState">
			<option value="0">InProgress</option>
			<option value="1">ReadyForPickUp</option>
			<option value="2">Completed</option>
		</select>
		<Button
			v-if="$props.type === 'create'"
			@click="createNew($props.order.id)"
			>Create new</Button
		>
		<Button
			v-if="$props.type === 'edit'"
			@click="saveChanges($props.order.id)"
			>Save changes</Button
		>
	</article>
</template>

<script lang="ts">
import Button from "./Button.vue";
import type { OrderDTO } from "@/App.vue";
import { apiUrl } from "@/App.vue";

export default {
	name: "Dialog",

	props: {
		order: {
			type: Object as () => OrderDTO,
			required: true,
		},
		type: {
			type: String,
			requried: true,
		},
	},

	components: {
		Button,
	},

	methods: {
		async saveChanges(id: number) {
			try {
				const res = await fetch(`${apiUrl}order/${id}`, {
					method: "PATCH",
				});
			} catch (error) {}
		},
		async createNew(id: number) {
			const res = await fetch(`${apiUrl}order/`, {
				method: "POST",
			});
		},
	},
};
</script>
