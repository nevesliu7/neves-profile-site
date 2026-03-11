<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import InteractiveCard from '$lib/components/InteractiveCard.svelte';
	import { fly, fade } from 'svelte/transition';
	import { trailTheme } from '$lib/stores/themeMode';

	type Mode = {
		name: string;
		icon: string;
		accent: string;
		tag: string;
		desc: string;
		trail: {
			primary: string;
			secondary: string;
			core: string;
		};
	};

	const modes: Mode[] = [
		{
			name: 'Research Mode',
			icon: '✦',
			accent: 'from-emerald-500/25 to-lime-400/10',
			tag: 'Question → Evidence',
			desc: 'Moves from questions to evidence, pattern, and insight.',
			trail: {
				primary: 'rgba(34, 197, 94, 0.46)',
				secondary: 'rgba(16, 185, 129, 0.38)',
				core: 'rgba(220, 252, 231, 0.95)'
			}
		},
		{
			name: 'Producer Mode',
			icon: '◉',
			accent: 'from-rose-500/25 to-orange-400/10',
			tag: 'Idea → Delivery',
			desc: 'Turns ideas into polished, audience-facing work.',
			trail: {
				primary: 'rgba(244, 63, 94, 0.44)',
				secondary: 'rgba(249, 115, 22, 0.36)',
				core: 'rgba(255, 228, 230, 0.95)'
			}
		},
		{
			name: 'Story Mode',
			icon: '✷',
			accent: 'from-fuchsia-500/25 to-violet-400/10',
			tag: 'Narrative → Emotion',
			desc: 'Builds stories that feel clear, human, and memorable.',
			trail: {
				primary: 'rgba(217, 70, 239, 0.46)',
				secondary: 'rgba(139, 92, 246, 0.38)',
				core: 'rgba(250, 232, 255, 0.95)'
			}
		},
		{
			name: 'Strategy Mode',
			icon: '⬢',
			accent: 'from-sky-500/25 to-cyan-400/10',
			tag: 'Signal → Direction',
			desc: 'Translates context, behavior, and attention into direction.',
			trail: {
				primary: 'rgba(14, 165, 233, 0.46)',
				secondary: 'rgba(6, 182, 212, 0.38)',
				core: 'rgba(224, 242, 254, 0.95)'
			}
		},
		{
			name: 'Builder Mode',
			icon: '△',
			accent: 'from-amber-500/25 to-yellow-400/10',
			tag: 'System → Execution',
			desc: 'Connects structure, tools, and momentum into usable systems.',
			trail: {
				primary: 'rgba(245, 158, 11, 0.44)',
				secondary: 'rgba(234, 179, 8, 0.36)',
				core: 'rgba(254, 249, 195, 0.95)'
			}
		}
	];

	let currentIndex = $state(0);
	let isSwitching = $state(false);

	let currentMode = $derived(modes[currentIndex]);

	$effect(() => {
		trailTheme.set(currentMode.trail);
	});

	async function spinMode() {
		if (isSwitching) return;
		isSwitching = true;

		const totalSteps = 8 + Math.floor(Math.random() * 5);

		for (let i = 0; i < totalSteps; i++) {
			currentIndex = (currentIndex + 1) % modes.length;
			await new Promise((resolve) => setTimeout(resolve, 65 + i * 10));
		}

		isSwitching = false;
	}
</script>

<div class="min-h-screen bg-slate-50 text-slate-900">
	<section class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12">
		<div class="grid gap-10 lg:grid-cols-2 lg:items-start">
			<div in:fly={{ y: 18, duration: 450 }}>
				<p class="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
					Academic Personal Profile
				</p>

				<h1 class="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
					Neves Liu
				</h1>

				<p class="mt-4 max-w-2xl text-xl leading-9 text-slate-600">
					University of Chicago graduate student working across media, strategy, and digital
					storytelling.
				</p>

				<p class="mt-8 max-w-2xl text-base leading-8 text-slate-600">
					My work connects academic thinking with media production, audience insight, and creative
					execution. This site brings together my background, experience, projects, and evolving
					digital portfolio.
				</p>

				<div class="mt-8 flex flex-wrap gap-4">
					<Button
						href="/about"
						class="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
					>
						View Profile
					</Button>

					<Button
						variant="outline"
						onclick={spinMode}
						class="transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
					>
						{isSwitching ? 'Switching...' : 'Switch My Mode'}
					</Button>
				</div>

				<div class="mt-12" in:fade={{ duration: 350 }}>
					<div
						class={`relative overflow-hidden rounded-3xl border border-slate-200 bg-linear-to-br ${currentMode.accent} p-px shadow-sm transition-all duration-300`}
					>
						<div class="rounded-[calc(1.5rem-1px)] bg-white/90 p-6 backdrop-blur">
							<div class="flex items-start justify-between gap-4">
								<div class="flex items-center gap-3">
									<div
										class={`flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-lg text-white shadow-sm transition-transform duration-300 ${isSwitching ? 'scale-95' : 'scale-100'}`}
									>
										{currentMode.icon}
									</div>

									<div>
										<p class="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
											Today’s Mode
										</p>
										<h2 class="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
											{currentMode.name}
										</h2>
									</div>
								</div>

								<div class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
									{currentMode.tag}
								</div>
							</div>

							<p class="mt-5 text-sm leading-7 text-slate-600">
								{currentMode.desc}
							</p>

							<div class="mt-5 flex flex-wrap gap-2">
								<div class="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
									Media
								</div>
								<div class="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">
									Strategy
								</div>
								<div class="rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700">
									Storytelling
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div in:fade={{ duration: 500 }}>
				<InteractiveCard className="p-8">
					<h2 class="text-2xl font-semibold tracking-tight text-slate-900">Quick Overview</h2>

					<div class="mt-6 grid gap-4 sm:grid-cols-2">
						<div class="rounded-2xl bg-slate-50 p-4 transition-colors duration-300 group-hover:bg-slate-100">
							<p class="text-sm text-slate-500">School</p>
							<p class="mt-2 font-semibold text-slate-900">University of Chicago</p>
						</div>

						<div class="rounded-2xl bg-slate-50 p-4 transition-colors duration-300 group-hover:bg-slate-100">
							<p class="text-sm text-slate-500">Discipline</p>
							<p class="mt-2 font-semibold text-slate-900">Digital Studies</p>
						</div>

						<div class="rounded-2xl bg-slate-50 p-4 transition-colors duration-300 group-hover:bg-slate-100">
							<p class="text-sm text-slate-500">Core Areas</p>
							<p class="mt-2 font-semibold text-slate-900">Media, Product, Marketing</p>
						</div>

						<div class="rounded-2xl bg-slate-50 p-4 transition-colors duration-300 group-hover:bg-slate-100">
							<p class="text-sm text-slate-500">Approach</p>
							<p class="mt-2 font-semibold text-slate-900">Storytelling + Execution</p>
						</div>
					</div>
				</InteractiveCard>
			</div>
		</div>
	</section>
</div>