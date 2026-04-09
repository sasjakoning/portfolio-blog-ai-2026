<template>
	<div>
		<StoryblokComponent v-if="story" :blok="story.content" />
	</div>
</template>

<script setup lang="ts">
const route = useRoute()
const story = await useStoryblokPage(route.params.slug as string)
useSeo({ title: story?.name })
</script>
