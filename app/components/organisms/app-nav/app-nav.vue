<template>
	<nav class="app-nav" :class="{ 'app-nav--open': isOpen }" aria-label="Main navigation">
		<!-- Mobile: hamburger toggle -->
		<button
			class="app-nav__toggle"
			:aria-expanded="isOpen"
			aria-controls="app-nav-menu"
			aria-label="Toggle navigation"
			@click="isOpen = !isOpen"
		>
			<Icon :name="isOpen ? 'lucide:x' : 'lucide:menu'" size="24" aria-hidden="true" />
		</button>

		<!-- Nav menu (overlay on mobile, sidebar on desktop) -->
		<div id="app-nav-menu" class="app-nav__menu" :aria-hidden="!isOpen">
			<ul class="app-nav__list">
				<li v-for="item in navItems" :key="item.to" class="app-nav__item">
					<NuxtLink
						class="app-nav__link"
						:to="item.to"
						:aria-current="route.path === item.to ? 'page' : undefined"
						@click="isOpen = false"
					>
						{{ item.label }}
					</NuxtLink>
				</li>
			</ul>
		</div>

		<!-- Mobile overlay backdrop -->
		<div
			class="app-nav__backdrop"
			aria-hidden="true"
			@click="isOpen = false"
		/>
	</nav>
</template>

<script setup lang="ts">
const route = useRoute()
const isOpen = ref(false)

// Close menu on route change
watch(() => route.path, () => {
	isOpen.value = false
})

const navItems = [
	{ label: 'Home', to: '/' },
	{ label: 'Blog', to: '/blog' },
	{ label: 'Projects', to: '/projects' },
	{ label: 'About', to: '/about' },
	{ label: 'Links', to: '/links' },
]
</script>

