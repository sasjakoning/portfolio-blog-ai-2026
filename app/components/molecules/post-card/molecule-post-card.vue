<template>
	<NuxtLink :to="`/${post.fullSlug}`" class="molecule-post-card">
		<div class="molecule-post-card__meta">
			<time v-if="post.date" class="molecule-post-card__date">{{ formattedDate }}</time>
			<div v-if="post.tags?.length" class="molecule-post-card__tags">
				<AtomTag v-for="tag in post.tags" :key="tag" :label="tag" />
			</div>
		</div>
		<h2 class="molecule-post-card__title">
			{{ post.title }}
		</h2>
		<p v-if="post.excerpt" class="molecule-post-card__excerpt">
			{{ post.excerpt }}
		</p>
	</NuxtLink>
</template>

<script setup lang="ts">
import type { PostCardData } from './types'

const props = defineProps<{
	post: PostCardData
}>()

const formattedDate = computed(() => {
	if (!props.post.date)
		return ''
	return new Date(props.post.date).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	})
})
</script>

<style scoped lang="scss">
@layer molecule {
	.molecule-post-card {
		display: block;
		padding: var(--space-l);
		border-radius: var(--space-corner-l);
		transition: background-color .15s ease;

		&:hover {
			background-color: var(--color-alt);
		}

		&__meta {
			display: flex;
			align-items: center;
			gap: var(--space-s);
			margin-bottom: var(--space-xs);
		}

		&__tags {
			display: flex;
			gap: var(--space-xxs);
		}

		&__date {
			font-size: .75rem;
			color: var(--color-tertiary);
		}

		&__title {
			margin-bottom: var(--space-xs);
			font-size: 1.125rem;
			font-weight: 600;
			color: var(--color-text);
		}

		&__excerpt {
			font-size: .9375rem;
			color: var(--color-tertiary);
		}
	}
}
</style>
