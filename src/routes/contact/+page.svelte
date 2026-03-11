<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Button } from '$lib/components/ui/button';

	let copied = $state(false);
	let buttonLabel = $derived(copied ? 'Copied Email' : 'Copy Email');

	const contactInfo = {
		email: 'yuyangliu777@gmail.com',
		location: 'Chicago & New York',
		linkedin: 'https://www.linkedin.com/in/yuyangliu777',
		github: 'https://github.com/nevesliu7',
		website: 'https://lyyspersonalwebsite.com'
	};

	async function copyEmail() {
		await navigator.clipboard.writeText(contactInfo.email);
		copied = true;
	}
</script>

<section class="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-12">
	<div class="max-w-4xl">
		<p class="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Contact</p>
		<h1 class="mt-4 text-4xl font-bold tracking-tight text-slate-950">Let’s connect</h1>
		<p class="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
			I’m interested in media, creative strategy, digital storytelling, and cross-functional work that
			connects ideas, audiences, and execution.
		</p>
	</div>

	<div class="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
		<Card class="rounded-3xl border-slate-200 shadow-sm">
			<CardHeader class="pb-2">
				<div class="flex items-center gap-4">
					<div class="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-lg font-semibold text-white">
						NL
					</div>
					<div>
						<CardTitle class="text-2xl">Neves Liu</CardTitle>
						<p class="mt-1 text-sm text-slate-500">Media · AI · Product · Marketing</p>
					</div>
				</div>
			</CardHeader>

			<CardContent class="space-y-7 pt-4">
				<div class="rounded-2xl bg-slate-50 p-5">
					<p class="text-xs uppercase tracking-[0.18em] text-slate-500">Email</p>
					<p class="mt-3 text-base font-medium text-slate-900">{contactInfo.email}</p>
				</div>

				<div class="rounded-2xl bg-slate-50 p-5">
					<p class="text-xs uppercase tracking-[0.18em] text-slate-500">Location</p>
					<p class="mt-3 text-base font-medium text-slate-900">{contactInfo.location}</p>
				</div>

				<div class="rounded-2xl bg-slate-50 p-5">
					<p class="text-xs uppercase tracking-[0.18em] text-slate-500">Availability</p>
					<p class="mt-3 text-base font-medium text-slate-900">
						Seeking full-time opportunities beginning June 2026
					</p>
				</div>

				<div class="flex flex-wrap gap-5 pt-8">
					<Button onclick={copyEmail}>{buttonLabel}</Button>
					<Button variant="outline" href={contactInfo.linkedin} target="_blank">LinkedIn</Button>
					<Button variant="outline" href={contactInfo.github} target="_blank">GitHub</Button>
					<Button variant="outline" href={contactInfo.website} target="_blank">Website</Button>
				</div>
			</CardContent>
		</Card>

		<div class="grid gap-6">
			<Card class="rounded-3xl border-slate-200 shadow-sm">
				<CardHeader>
					<CardTitle class="text-2xl">Current focus</CardTitle>
				</CardHeader>

				<CardContent>
					<p class="text-base leading-8 text-slate-600">
						I’m currently focused on graduate study and opportunities across new media,
						brand marketing strategy, digital production, and audience-facing storytelling.
					</p>
				</CardContent>
			</Card>

			<Card class="rounded-3xl border-slate-200 shadow-sm">
				<CardHeader>
					<CardTitle class="text-2xl">What I bring</CardTitle>
				</CardHeader>

				<CardContent>
					<div class="grid gap-3 sm:grid-cols-2">
						<div class="rounded-2xl bg-slate-50 p-4">
							<p class="text-sm font-semibold text-slate-900">Cross-platform thinking</p>
							<p class="mt-2 text-sm leading-7 text-slate-600">
								Comfortable across media, product, research, and storytelling contexts.
							</p>
						</div>

						<div class="rounded-2xl bg-slate-50 p-4">
							<p class="text-sm font-semibold text-slate-900">Creative execution</p>
							<p class="mt-2 text-sm leading-7 text-slate-600">
								Interested in turning strategy into clear, audience-facing work.
							</p>
						</div>

						<div class="rounded-2xl bg-slate-50 p-4">
							<p class="text-sm font-semibold text-slate-900">Global perspective</p>
							<p class="mt-2 text-sm leading-7 text-slate-600">
								Working across Chinese and U.S. media, academic, and professional environments.
							</p>
						</div>

						<div class="rounded-2xl bg-slate-50 p-4">
							<p class="text-sm font-semibold text-slate-900">Collaborative mindset</p>
							<p class="mt-2 text-sm leading-7 text-slate-600">
								Drawn to roles that require communication, alignment, and momentum.
							</p>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	</div>
</section>