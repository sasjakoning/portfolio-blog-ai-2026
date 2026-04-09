<template>
	<component
		:is="tag"
		v-bind="tagProps"
		:class="['atom-button', `atom-button--${variant}`, `atom-button--${size}`]"
	>
		<slot />
	</component>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
	variant?: 'primary' | 'secondary' | 'ghost'
	size?: 's' | 'm' | 'l'
	to?: string
}>(), {
	variant: 'primary',
	size: 'm',
})

const tag = computed(() => props.to ? resolveComponent('NuxtLink') : 'button')
const tagProps = computed(() => props.to ? { to: props.to } : { type: 'button' })
</script>

<style scoped lang="scss">
@layer atom {
	.atom-button {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		padding: var(--space-xs) var(--space-m);
		border: var(--space-stroke-s) solid transparent;
		border-radius: var(--space-corner-m);
		font-weight: 500;
		font-size: 1rem;
		cursor: pointer;
		transition: color .15s ease, background-color .15s ease, border-color .15s ease;

		&--primary {
			color: var(--color-secondary);
			background-color: var(--color-primary);
			border-color: var(--color-primary);

			&:hover {
				opacity: .85;
			}
		}

		&--secondary {
			color: var(--color-text);
			background-color: transparent;
			border-color: var(--color-light-gray);

			&:hover {
				background-color: var(--color-alt);
			}
		}

		&--ghost {
			color: var(--color-text);
			background-color: transparent;

			&:hover {
				background-color: var(--color-alt);
			}
		}

		&--s {
			padding: var(--space-xxs) var(--space-s);
			font-size: .875rem;
		}

		&--l {
			padding: var(--space-s) var(--space-l);
			font-size: 1.125rem;
		}
	}
}
</style>
