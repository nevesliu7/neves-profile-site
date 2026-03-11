<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';

	const experiences = [
		{
			title: 'Media Producer',
			org: 'SMG International (Eastern TV Broadcasting)',
			period: 'Dec 2024 – Jan 2026',
			summary:
				'Produced news features, multimedia press releases, and event coverage across TV, digital, and social platforms. Combined interview production, event coordination, and reporting workflows in a fast-moving international media environment.',
			highlights: [
				'Conducted in-depth interviews with hundreds of public figures across politics, business, and entertainment',
				'Produced content distributed to a 100M+ global audience',
				'Directed large-scale international events with partners including the UN, Fashion 4 Development, and the Forum for World Education',
				'Delivered a livestream with 500K+ viewers',
				'Maintained trackers, status updates, and recap materials for stakeholder decisions'
			]
		},
		{
			title: 'Product Manager & Leader',
			org: 'Social App',
			period: 'Oct 2025 – Feb 2026',
			summary:
				'Led product discovery for a social interaction platform and translated user research into product priorities, KPI design, and feature iteration.',
			highlights: [
				'Synthesized 200+ surveys and interviews to identify funnel friction',
				'Defined MVP, North Star, and key KPIs',
				'Worked across product, design, and engineering thinking',
				'Improved trust and matching efficiency through prioritized iteration'
			]
		},
		{
			title: 'Co-Director',
			org: 'Hunan Broadcasting System',
			period: 'Jul 2023 – Sep 2024',
			summary:
				'Supported large-scale broadcast production under tight timelines, coordinating logistics, handoffs, and stakeholder alignment in a high-pressure media setting.',
			highlights: [
				'Ran fast-paced production operations across overlapping timelines',
				'Helped drive No. 1 time-slot ratings',
				'Contributed to 8 consecutive viewership championships',
				'Worked within a platform scale associated with 6.4 billion views'
			]
		},
		{
			title: 'Co-Director',
			org: 'Youku',
			period: 'May 2024 – Sep 2024',
			summary:
				'Managed large-volume submission workflows and helped improve review consistency through tracking and selection structure.',
			highlights: [
				'Managed 3,000+ submissions',
				'Tracked statuses, follow-ups, and next steps',
				'Improved consistency through a structured selection framework',
				'Supported a project scale of 74.18M+ total viewing hours'
			]
		},
		{
			title: 'President & Founder',
			org: 'Blueline TV',
			period: 'Mar 2022 – Feb 2025',
			summary:
				'Built and led a multicultural media organization focused on content production, team leadership, and partnership development.',
			highlights: [
				'Led a 70+ member multicultural media team',
				'Oversaw production coordination, staffing, scheduling, and delivery',
				'Built partnerships and sponsorships to expand resources',
				'Supported repeatable workflows and consistent publishing'
			]
		},
		{
			title: 'Social Media & Event Organizer',
			org: 'UChi CSSA & UW–Madison CUSA',
			period: 'Aug 2021 – Present',
			summary:
				'Planned community-facing events and coordinated cross-platform promotion across student organizations and multi-university collaborations.',
			highlights: [
				'Delivered events with 500–1,000+ attendees',
				'Executed cross-platform promotion on Instagram, TikTok, and YouTube',
				'Coordinated multi-university collaborations across the U.S.',
				'Managed communications, timelines, and recap documentation'
			]
		}
	];
</script>

<section class="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-12">
	<div class="max-w-4xl">
		<p class="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Experience</p>
		<h1 class="mt-4 text-4xl font-bold tracking-tight text-slate-950">Professional experience</h1>
		<p class="mt-6 text-lg leading-8 text-slate-600">
			My experience spans media production, digital storytelling, product thinking, live events,
			and cross-platform audience strategy. Across roles, I have worked at the intersection of
			creative execution, operations, and communication.
		</p>
	</div>

	<div class="mt-10 space-y-6">
		{#each experiences as item}
			<Card class="rounded-2xl border-slate-200 shadow-sm">
				<CardHeader>
					<div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
						<div>
							<CardTitle class="text-xl">{item.title}</CardTitle>
							<p class="mt-1 text-base font-medium text-slate-700">{item.org}</p>
						</div>
						<span class="text-sm text-slate-500">{item.period}</span>
					</div>
				</CardHeader>

				<CardContent>
					<p class="text-sm leading-7 text-slate-600">{item.summary}</p>

					<div class="mt-4 grid gap-3 sm:grid-cols-2">
						{#each item.highlights as highlight}
							<div class="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
								{highlight}
							</div>
						{/each}
					</div>
				</CardContent>
			</Card>
		{/each}
	</div>
</section>