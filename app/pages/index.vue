<template>
	<div class="page-home">
		<section class="page-home__hero">
			<h1 class="page-home__name">
				Sasja Koning
			</h1>
			<p class="page-home__tagline">
				Designer and frontend developer.
			</p>
			<div class="page-home__actions">
				<AtomButton to="/blog">
					Read my blog
				</AtomButton>
				<AtomButton to="/projects" variant="secondary">
					See my projects
				</AtomButton>
			</div>
		</section>
	</div>
</template>

<script setup lang="ts">
useSeo({ description: 'Designer and frontend developer.' })
</script>

<style scoped lang="scss">
.page-home {
	&__hero {
		display: flex;
		flex-direction: column;
		justify-content: center;
		min-height: 50dvh;
		padding-bottom: var(--space-xxl);
	}

	&__name {
		margin-bottom: var(--space-xs);
		font-size: 2.5rem;

		@include desktop {
			font-size: 3rem;
		}
	}

	&__tagline {
		margin-bottom: var(--space-xl);
		font-size: 1.125rem;
		color: var(--color-tertiary);
	}

	&__actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-s);
	}
}
</style>
