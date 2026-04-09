// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	modules: [
		['@storyblok/nuxt', {
			accessToken: process.env.NUXT_STORYBLOK_TOKEN,
			apiOptions: {
				region: 'eu',
			},
			devtools: true,
		}],
		'@nuxt/icon',
		'@nuxt/image',
		'@nuxt/fonts',
		'@nuxt/scripts',
		'@pinia/nuxt',
		'nuxt-shiki',
		['@nuxtjs/stylelint-module', { lintOnStart: false }],
	],
	components: {
		dirs: [
			{
				path: '~/components/atoms',
				prefix: 'Atom',
				global: true,
			},
			{
				path: '~/components/molecules',
				prefix: 'Molecule',
				global: true,
			},
			{
				path: '~/components/organisms',
				prefix: 'Organism',
				global: true,
			},
			{
				path: '~/components',
				pathPrefix: false,
				global: true,
			},
		],
	},
	devtools: {
		enabled: true,
		timeline: {
			enabled: true,
		},
	},
	css: ['~/assets/scss/style.scss'],
	vite: {
		css: {
			preprocessorOptions: {
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				scss: {
					api: 'modern-compiler',
					additionalData: '@use "~/assets/scss/mixins/media" as *;',
				} as any,
			},
		},
	},
	fonts: {
		defaults: {
			weights: ['100 1000'],
		},
	},
	features: {
		inlineStyles: false,
	},
})
