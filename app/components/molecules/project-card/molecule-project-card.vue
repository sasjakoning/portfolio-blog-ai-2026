<template>
	<NuxtLink :to="`/${project.fullSlug}`" class="molecule-project-card">
		<h2 class="molecule-project-card__title">
			{{ project.title }}
		</h2>
		<div v-if="project.tags?.length" class="molecule-project-card__tags">
			<AtomTag v-for="tag in project.tags" :key="tag" :label="tag" />
		</div>
		<p v-if="project.description" class="molecule-project-card__description">
			{{ project.description }}
		</p>
	</NuxtLink>
</template>

<script setup lang="ts">
import type { ProjectCardData } from './types'

defineProps<{
	project: ProjectCardData
}>()
</script>

<style scoped lang="scss">
@layer molecule {
	.molecule-project-card {
		display: block;
		padding: var(--space-l);
		border: var(--space-stroke-s) solid var(--color-alt);
		border-radius: var(--space-corner-l);
		transition: border-color .15s ease, background-color .15s ease;

		&:hover {
			border-color: var(--color-light-gray);
			background-color: var(--color-alt);
		}

		&__title {
			margin-bottom: var(--space-xs);
			font-size: 1.125rem;
			font-weight: 600;
			color: var(--color-text);
		}

		&__tags {
			display: flex;
			flex-wrap: wrap;
			gap: var(--space-xxs);
			margin-bottom: var(--space-s);
		}

		&__description {
			font-size: .9375rem;
			color: var(--color-tertiary);
		}
	}
}
</style>
