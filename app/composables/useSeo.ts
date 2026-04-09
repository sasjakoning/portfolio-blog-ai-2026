interface SeoOptions {
	title?: string
	description?: string
	ogImage?: string
}

const SITE_NAME = 'Sasja Koning'
const DEFAULT_DESCRIPTION = 'Designer and frontend developer.'

export function useSeo(options: SeoOptions = {}) {
	const { title, description = DEFAULT_DESCRIPTION, ogImage } = options

	const fullTitle = title ? `${title} — ${SITE_NAME}` : SITE_NAME

	useSeoMeta({
		title: fullTitle,
		description,
		ogTitle: fullTitle,
		ogDescription: description,
		ogImage: ogImage ?? undefined,
		twitterCard: 'summary_large_image',
	})
}
