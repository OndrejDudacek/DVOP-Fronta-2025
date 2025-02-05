<template>
	<li v-if="order" :class="orderState">
		<h2>{{ order.number }}</h2>
		<p>{{ orderDescription }}</p>
		<strong>{{ orderState }}</strong>
	</li>
</template>

<script lang="ts">
enum OrderState {
	InProgress,
	ReadyForPickUp,
	Completed,
}

export default {
	name: "Order",
	props: {
		order: Object,
	},
	computed: {
		orderState(): string {
			if (!this.order) return "";
			return OrderState[this.order.state];
		},
		orderDescription(): string {
			if (!this.order || !this.order.description) return "–";
			return this.order.description;
		}
	},
};
</script>

<style scoped>
  li {
    display: flex;
    justify-content: space-between;
  }

  .InProgess {
    background-color: rgba(73, 73, 203, 0.4);
  }

  .ReadyForPickUp {
    background-color: rgba(156, 130, 81, 0.4);
  }

  .Completed {
    background-color: rgba(90, 162, 90, 0.4);
  }
</style>
