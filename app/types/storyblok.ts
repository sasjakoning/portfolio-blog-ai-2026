export interface SbPageContent {
	component: 'page'
	title: string
	body: unknown[]
}

export interface SbBlogPostContent {
	component: 'blog-post'
	title: string
	excerpt: string
	date: string
	tags: string[]
	body: unknown
}

export interface SbProjectContent {
	component: 'project'
	title: string
	description: string
	tags: string[]
	body: unknown
	url?: string
	repo?: string
}
