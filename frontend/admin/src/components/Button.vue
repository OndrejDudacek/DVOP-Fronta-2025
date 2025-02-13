<template>
	<!-- Button component with a slot for custom content -->
	<button>
		<slot></slot>
	</button>
</template>

<script lang="ts">
export default {
	name: "Button",
};
</script>

<style>
button {
	cursor: pointer;
	transition: scale 0.1s;
}

button:hover {
	scale: 1.05;
}
</style>
