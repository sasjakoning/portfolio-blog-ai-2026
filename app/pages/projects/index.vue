<template>
	<div>
		<h1>Projects</h1>
		<div v-if="projects.length" class="project-grid">
			<MoleculeProjectCard
				v-for="project in projects"
				:key="project.id"
				:project="{
					title: project.name,
					fullSlug: project.full_slug,
					description: project.content.description,
					tags: project.content.tags,
				}"
			/>
		</div>
		<p v-else class="empty-state">
			No projects yet.
		</p>
	</div>
</template>

<script setup lang="ts">
import type { SbProjectContent } from '~/types/storyblok'

useSeo({ title: 'Projects' })

const projects = await useStoryblokList<SbProjectContent>('projects', {
	startsWith: 'projects/',
	contentType: 'project',
})
</script>

<style scoped lang="scss">
h1 {
	margin-bottom: var(--space-l);
}

.project-grid {
	display: grid;
	grid-template-columns: 1fr;
	gap: var(--space-m);

	@include desktop {
		grid-template-columns: repeat(2, 1fr);
	}
}

.empty-state {
	color: var(--color-tertiary);
}
</style>
