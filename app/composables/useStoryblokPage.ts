import type { ISbStoryData } from '@storyblok/nuxt'

/**
 * Fetch a Storyblok story by slug.
 * Returns null if no token is configured or the story is not found.
 * Use `deep: true` for Nuxt 4 visual editor support.
 */
export async function useStoryblokPage(slug: string): Promise<ISbStoryData | null> {
	const { data } = await useAsyncData(`story:${slug}`, () =>
		useStoryblokApi().get(`cdn/stories/${slug}`, {
			version: import.meta.dev ? 'draft' : 'published',
		}).then(res => res.data.story).catch(() => null),
	)

	if (data.value) {
		useStoryblokBridge(
			data.value.id,
			story => Object.assign(data.value!, story),
			{ resolveRelations: [], deep: true },
		)
	}

	return data.value ?? null
}
