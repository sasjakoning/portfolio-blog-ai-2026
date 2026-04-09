<template>
	<article v-editable="blok" class="sb-blog-post">
		<header class="sb-blog-post__header">
			<div class="sb-blog-post__meta">
				<time v-if="blok.date" class="sb-blog-post__date">{{ formattedDate }}</time>
				<div v-if="blok.tags?.length" class="sb-blog-post__tags">
					<AtomTag v-for="tag in blok.tags" :key="tag" :label="tag" />
				</div>
			</div>
			<h1 class="sb-blog-post__title">
				{{ blok.title }}
			</h1>
			<p v-if="blok.excerpt" class="sb-blog-post__excerpt">
				{{ blok.excerpt }}
			</p>
		</header>
		<div class="sb-blog-post__body prose" v-html="renderedBody" />
	</article>
</template>

<script setup lang="ts">
import type { SbBlogPostContent } from '~/types/storyblok'
import { renderRichText } from '@storyblok/nuxt'

const props = defineProps<{
	blok: SbBlogPostContent
}>()

const renderedBody = computed(() => renderRichText(props.blok.body))

const formattedDate = computed(() => {
	if (!props.blok.date)
		return ''
	return new Date(props.blok.date).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	})
})
</script>

<style scoped lang="scss">
.sb-blog-post {
	max-width: 65ch;

	&__meta {
		display: flex;
		align-items: center;
		gap: var(--space-s);
		margin-bottom: var(--space-s);
	}

	&__tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xxs);
	}

	&__date {
		font-size: .875rem;
		color: var(--color-tertiary);
	}

	&__title {
		margin-bottom: var(--space-s);
	}

	&__excerpt {
		margin-bottom: var(--space-xl);
		font-size: 1.125rem;
		color: var(--color-tertiary);
	}

	&__body {
		margin-top: var(--space-xl);
	}
}
</style>
