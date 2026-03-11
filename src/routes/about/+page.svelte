<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';

	const education = [
		{
			degree: 'Master of Digital Studies',
			institution: 'University of Chicago',
			period: 'Expected Jun 2026',
			details: 'Focused on Digital Media and Data Management, with coursework spanning media ecosystems, brand marketing, data management and visualization, and AI prototyping.'
		},
		{
			degree: 'Bachelor’s Degree, Double Major',
			institution: 'University of Wisconsin–Madison',
			period: 'Dec 2024',
			details: 'Double major in Education Studies and Communication Arts (Film, TV, Radio), with certificates in Digital Cinema and Digital Studies.'
		}
	];

	const highlights = [
		'Official Sponsor Journalist for CES 2025',
		'2023 UW–Madison Undergraduate Scholarship recipient',
		'Produced a project nominated as one of UW–Madison’s most innovative creative projects in 2023',
		'Invited to UW–Madison’s 2023 Leadership Conference',
		'GRE: 338'
	];

	const skills = [
		'SvelteKit',
		'TypeScript',
		'Tailwind CSS',
		'shadcn-svelte',
		'Python',
		'SQL',
		'Tableau',
		'Neo4j / Cypher',
		'HTML / CSS / JavaScript',
		'Adobe Premiere Pro',
		'After Effects',
		'CapCut',
		'Figma',
		'Canva',
		'Google Analytics',
		'Content Strategy',
		'Media Production',
		'Audience Insight',
		'AI Workflow Integration',
		'English + Mandarin'
	];
</script>

<section class="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-12">
	<div class="max-w-4xl">
		<p class="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">About</p>
		<h1 class="mt-4 text-4xl font-bold tracking-tight text-slate-950">Education and profile</h1>
		<p class="mt-6 text-lg leading-8 text-slate-600">
			I am a graduate student at the University of Chicago working at the intersection of media,
			communication, digital storytelling, and data-informed creative strategy. My background combines
			academic training, large-scale media production, social platform thinking, and emerging technology.
		</p>
		<p class="mt-4 text-base leading-8 text-slate-600">
			I am especially interested in how storytelling travels across platforms, how audience behavior can
			be translated into strategy, and how creative work can remain both culturally relevant and
			operationally effective.
		</p>
	</div>

	<div class="mt-10 grid gap-6">
		{#each education as item}
			<Card class="rounded-2xl border-slate-200 shadow-sm">
				<CardHeader>
					<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
						<CardTitle class="text-xl">{item.degree}</CardTitle>
						<span class="text-sm text-slate-500">{item.period}</span>
					</div>
					<p class="text-base font-medium text-slate-700">{item.institution}</p>
				</CardHeader>

				<CardContent>
					<p class="text-sm leading-7 text-slate-600">{item.details}</p>
				</CardContent>
			</Card>
		{/each}
	</div>

	<Card class="mt-10 rounded-2xl border-slate-200 shadow-sm">
		<CardHeader>
			<CardTitle class="text-xl">Highlights</CardTitle>
		</CardHeader>

		<CardContent>
			<div class="grid gap-3 sm:grid-cols-2">
				{#each highlights as highlight}
					<div class="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
						{highlight}
					</div>
				{/each}
			</div>
		</CardContent>
	</Card>

	<Card class="mt-10 rounded-2xl border-slate-200 shadow-sm">
		<CardHeader>
			<CardTitle class="text-xl">Skills</CardTitle>
		</CardHeader>

		<CardContent>
			<div class="flex flex-wrap gap-3">
				{#each skills as skill}
					<div class="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-700">
						{skill}
					</div>
				{/each}
			</div>
		</CardContent>
	</Card>
</section>