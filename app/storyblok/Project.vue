<template>
	<article v-editable="blok" class="sb-project">
		<header class="sb-project__header">
			<h1 class="sb-project__title">
				{{ blok.title }}
			</h1>
			<div v-if="blok.tags?.length" class="sb-project__tags">
				<AtomTag v-for="tag in blok.tags" :key="tag" :label="tag" />
			</div>
			<p v-if="blok.description" class="sb-project__description">
				{{ blok.description }}
			</p>
			<div v-if="blok.url || blok.repo" class="sb-project__links">
				<AtomButton v-if="blok.url" :to="blok.url" size="s">
					Visit project
				</AtomButton>
				<AtomButton v-if="blok.repo" :to="blok.repo" variant="secondary" size="s">
					View source
				</AtomButton>
			</div>
		</header>
		<div class="sb-project__body prose" v-html="renderedBody" />
	</article>
</template>

<script setup lang="ts">
import type { SbProjectContent } from '~/types/storyblok'
import { renderRichText } from '@storyblok/nuxt'

const props = defineProps<{
	blok: SbProjectContent
}>()

const renderedBody = computed(() => renderRichText(props.blok.body))
</script>

<style scoped lang="scss">
.sb-project {
	max-width: 65ch;

	&__title {
		margin-bottom: var(--space-s);
	}

	&__tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xxs);
		margin-bottom: var(--space-m);
	}

	&__description {
		margin-bottom: var(--space-l);
		font-size: 1.125rem;
		color: var(--color-tertiary);
	}

	&__links {
		display: flex;
		gap: var(--space-s);
		margin-bottom: var(--space-xl);
	}

	&__body {
		margin-top: var(--space-xl);
	}
}
</style>
