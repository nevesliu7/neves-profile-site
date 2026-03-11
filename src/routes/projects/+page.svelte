<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import InteractiveCard from '$lib/components/InteractiveCard.svelte';
	import { fade, fly } from 'svelte/transition';

	const projects = [
		{
			title: 'Academic Personal Profile Site',
			category: 'Web Development',
			description:
				'A multi-route personal profile site built with SvelteKit, TypeScript, Tailwind, and shadcn-svelte. Designed to present academic background, professional experience, and project work in a responsive format.',
			tools: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'shadcn-svelte'],
			outcome: 'Built a polished academic profile website for deployment and portfolio use.'
		},
		{
			title: 'OCHRE Spatial Units App',
			category: 'Web Development',
			description:
				'Built a Svelte app using the OCHRE SDK and API to create a searchable table, a map view, and a dynamic route for individual records.',
			tools: ['SvelteKit', 'OCHRE SDK', 'TypeScript', 'Tailwind CSS'],
			outcome: 'Translated structured cultural data into an interactive web experience.'
		},
		{
			title: 'Media Strategy and Audience Research Projects',
			category: 'Research',
			description:
				'Conducted communication and media-related research focused on audience behavior, platform logic, and storytelling impact across digital environments.',
			tools: ['Research Writing', 'Audience Insight', 'Media Analysis'],
			outcome: 'Connected academic analysis with real-world platform strategy.'
		},
		{
			title: 'Social App Product Discovery',
			category: 'Product',
			description:
				'Led early-stage product discovery by synthesizing surveys and interviews, defining MVP priorities, and identifying KPI structures for a social interaction platform.',
			tools: ['User Research', 'Product Thinking', 'KPI Design'],
			outcome: 'Turned user insight into clearer product direction.'
		},
		{
			title: 'Cross-Platform Media Production',
			category: 'Media',
			description:
				'Produced interview-led and event-based content across television, livestream, and digital channels, aligning editorial storytelling with operational execution.',
			tools: ['Production', 'Interviewing', 'Content Strategy', 'Live Events'],
			outcome: 'Delivered work across large-scale audience and event contexts.'
		},
		{
			title: 'Children’s Book and Long-Form Writing Projects',
			category: 'Writing',
			description:
				'Developed long-form educational and narrative writing projects with attention to structure, readability, audience adaptation, and thematic coherence.',
			tools: ['Writing', 'Editing', 'Narrative Design'],
			outcome: 'Strengthened the bridge between research, education, and storytelling.'
		}
	];

	let query = $state('');
	let videoEl = $state<HTMLVideoElement | null>(null);
	let videoPlaying = $state(false);
	let hoverMessage = $state('Hover preview active. Click video to enable sound.');

	let filteredProjects = $derived(
		projects.filter((project) => {
			const q = query.toLowerCase().trim();
			if (!q) return true;

			return (
				project.title.toLowerCase().includes(q) ||
				project.category.toLowerCase().includes(q) ||
				project.description.toLowerCase().includes(q) ||
				project.tools.join(' ').toLowerCase().includes(q)
			);
		})
	);

	async function handleVideoEnter() {
		if (!videoEl) return;

		try {
			videoEl.muted = true;
			videoEl.loop = true;
			await videoEl.play();
			videoPlaying = true;
			hoverMessage = 'Hover preview active. Click video to enable sound.';
		} catch (error) {
			videoPlaying = false;
			hoverMessage = 'Preview unavailable.';
		}
	}

	async function handleVideoClick() {
		if (!videoEl) return;

		try {
			videoEl.muted = false;
			videoEl.volume = 1;
			await videoEl.play();
			videoPlaying = true;
			hoverMessage = 'Audio enabled';
		} catch (error) {
			hoverMessage = 'Browser blocked audio or the video has no sound track.';
		}
	}
</script>

<section class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12">
	<div class="max-w-4xl" in:fly={{ y: 16, duration: 450 }}>
		<p class="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Projects</p>
		<h1 class="mt-4 text-4xl font-bold tracking-tight text-slate-950">Selected projects</h1>
		<p class="mt-6 text-lg leading-8 text-slate-600">
			My projects sit across web development, media production, research, product thinking, and
			long-form storytelling. This page highlights how I translate ideas into usable, audience-facing work.
		</p>
	</div>

	<div class="mt-10" in:fade={{ duration: 500 }}>
		<InteractiveCard className="overflow-hidden p-0">
			<div
				role="presentation"
				class="group relative bg-black"
				onmouseenter={handleVideoEnter}
			>
				<video
					bind:this={videoEl}
					class="h-64 w-full object-cover md:h-105"
					autoplay
					muted
					loop
					playsinline
					preload="auto"
					onclick={handleVideoClick}
				>
					<source src="/video/lululemon-ad.mp4" type="video/mp4" />
					Your browser does not support the video tag.
				</video>

				<div class="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent"></div>

				<div class="absolute inset-x-0 bottom-0 p-6 text-white">
					<p class="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
						Recent Creative Exploration
					</p>
					<h2 class="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
						Lululemon Commercial Concept
					</h2>
					<p class="mt-3 max-w-2xl text-sm leading-7 text-white/85">
						A premium fashion and lifestyle ad concept built around clean texture, cinematic pacing,
						and a controlled visual atmosphere.
					</p>

					<div class="mt-4 flex flex-wrap items-center gap-3 text-sm text-white/85">
						<span class="rounded-full bg-white/15 px-3 py-1 backdrop-blur">
							{hoverMessage}
						</span>
					</div>
				</div>
			</div>
		</InteractiveCard>
	</div>

	<div class="mt-10 max-w-xl">
		<Input bind:value={query} placeholder="Search by project title, category, or tool..." />
	</div>

	<p class="mt-4 text-sm text-slate-500">
		Showing {filteredProjects.length} project{filteredProjects.length === 1 ? '' : 's'}
	</p>

	<div class="mt-10 grid gap-6 md:grid-cols-2">
		{#each filteredProjects as project}
			<div in:fade={{ duration: 350 }}>
				<InteractiveCard className="h-full">
					<Card class="h-full rounded-3xl border-0 shadow-none">
						<CardHeader>
							<div class="flex items-start justify-between gap-4">
								<div>
									<CardTitle class="text-xl">{project.title}</CardTitle>
									<p class="mt-2 text-sm font-medium text-slate-500">{project.category}</p>
								</div>
							</div>
						</CardHeader>

						<CardContent>
							<p class="text-sm leading-7 text-slate-600">{project.description}</p>

							<p class="mt-4 text-sm font-medium text-slate-800">Outcome</p>
							<p class="mt-1 text-sm leading-7 text-slate-600">{project.outcome}</p>

							<div class="mt-4 flex flex-wrap gap-2">
								{#each project.tools as tool}
									<div
										class="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs text-slate-700 transition-transform duration-200 hover:scale-[1.03]"
									>
										{tool}
									</div>
								{/each}
							</div>
						</CardContent>
					</Card>
				</InteractiveCard>
			</div>
		{/each}
	</div>
</section>