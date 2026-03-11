<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import GlobalCursorTrail from '$lib/components/GlobalCursorTrail.svelte';

	const navItems = [
		{ href: '/', label: 'Home' },
		{ href: '/about', label: 'About' },
		{ href: '/experience', label: 'Experience' },
		{ href: '/projects', label: 'Projects' },
		{ href: '/contact', label: 'Contact' }
	];

	let { children } = $props();
	let currentPath = $derived(page.url.pathname);
</script>

<div class="min-h-screen bg-slate-50 text-slate-900">
	<GlobalCursorTrail />

	<header class="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
		<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
			<a href="/" class="text-lg font-semibold tracking-tight text-slate-900 transition-opacity hover:opacity-80">
				Neves Liu
			</a>

			<nav class="flex flex-wrap gap-2">
				{#each navItems as item}
					<a
						href={item.href}
						class={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
							currentPath === item.href
								? 'bg-slate-900 text-white'
								: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:-translate-y-0.5'
						}`}
					>
						{item.label}
					</a>
				{/each}
			</nav>
		</div>
	</header>

	<main>
		{@render children()}
	</main>
</div>