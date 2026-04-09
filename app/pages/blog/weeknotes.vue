<template>
	<div>
		<h1>Weeknotes</h1>
		<div v-if="posts.length" class="post-list">
			<MoleculePostCard
				v-for="post in posts"
				:key="post.id"
				:post="{
					title: post.name,
					fullSlug: post.full_slug,
					date: post.content.date,
					excerpt: post.content.excerpt,
					tags: post.content.tags,
				}"
			/>
		</div>
		<p v-else class="empty-state">
			No weeknotes yet.
		</p>
	</div>
</template>

<script setup lang="ts">
import type { SbBlogPostContent } from '~/types/storyblok'

useSeo({ title: 'Weeknotes' })

const posts = await useStoryblokList<SbBlogPostContent>('blog-weeknotes', {
	startsWith: 'blog/weeknotes/',
	contentType: 'blog-post',
	sortBy: 'content.date:desc',
})
</script>

<style scoped lang="scss">
h1 {
	margin-bottom: var(--space-l);
}

.post-list {
	display: flex;
	flex-direction: column;
	margin: 0 calc(-1 * var(--space-l));
}

.empty-state {
	color: var(--color-tertiary);
}
</style>
