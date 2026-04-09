import type { ISbStoryData } from '@storyblok/nuxt'

interface ListOptions {
	startsWith?: string
	contentType?: string
	perPage?: number
	sortBy?: string
}

export async function useStoryblokList<T = Record<string, unknown>>(
	key: string,
	options: ListOptions = {},
): Promise<ISbStoryData<T>[]> {
	const { data } = await useAsyncData(`stories:${key}`, () =>
		useStoryblokApi().get('cdn/stories', {
			version: import.meta.dev ? 'draft' : 'published',
			starts_with: options.startsWith,
			content_type: options.contentType,
			per_page: options.perPage ?? 50,
			sort_by: options.sortBy,
		}).then(res => res.data.stories as ISbStoryData<T>[]).catch(() => [] as ISbStoryData<T>[]),
	)

	return data.value ?? []
}
