<template>
	<div>
		<StoryblokComponent v-if="story" :blok="story.content" />
	</div>
</template>

<script setup lang="ts">
const route = useRoute()
const story = await useStoryblokPage(`projects/${route.params.slug}`)
useSeo({ title: story?.name })
</script>
