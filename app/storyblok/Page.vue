<template>
	<div v-editable="blok" class="sb-page">
		<h1 v-if="blok.title" class="sb-page__title">
			{{ blok.title }}
		</h1>
		<StoryblokComponent
			v-for="block in blok.body"
			:key="(block as Record<string, unknown>)._uid as string"
			:blok="block"
		/>
	</div>
</template>

<script setup lang="ts">
import type { SbPageContent } from '~/types/storyblok'

defineProps<{
	blok: SbPageContent
}>()
</script>
