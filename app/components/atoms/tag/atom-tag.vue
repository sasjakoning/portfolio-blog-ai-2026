<template>
	<span class="atom-tag">{{ label }}</span>
</template>

<script setup lang="ts">
defineProps<{
	label: string
}>()
</script>

<style scoped lang="scss">
@layer atom {
	.atom-tag {
		display: inline-block;
		padding: var(--space-xxs) var(--space-s);
		border-radius: var(--space-corner-l);
		font-size: .75rem;
		font-weight: 500;
		color: var(--color-tertiary);
		background-color: var(--color-alt);
	}
}
</style>
