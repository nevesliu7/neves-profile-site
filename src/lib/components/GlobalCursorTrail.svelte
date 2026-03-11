<script lang="ts">
	import { onMount } from 'svelte';
	import { trailTheme } from '$lib/stores/themeMode';

	type Dot = {
		x: number;
		y: number;
		size: number;
		opacity: number;
		primary: string;
		secondary: string;
		core: string;
		id: number;
	};

	let dots = $state<Dot[]>([]);
	let counter = 0;
	let lastX = 0;
	let lastY = 0;
	let raf = 0;

	let theme = $state({
		primary: 'rgba(34, 197, 94, 0.42)',
		secondary: 'rgba(16, 185, 129, 0.34)',
		core: 'rgba(220, 252, 231, 0.75)'
	});

	function spawnDot(x: number, y: number) {
		dots = [
			...dots,
			{
				x,
				y,
				size: 26 + Math.random() * 22,
				opacity: 0.34 + Math.random() * 0.2,
				primary: theme.primary,
				secondary: theme.secondary,
				core: theme.core,
				id: counter++
			}
		].slice(-24);
	}

	function handleMove(event: MouseEvent) {
		const x = event.clientX;
		const y = event.clientY;

		const dx = Math.abs(x - lastX);
		const dy = Math.abs(y - lastY);

		if (dx + dy > 5) {
			spawnDot(x, y);
			lastX = x;
			lastY = y;
		}
	}

	onMount(() => {
		const unsubscribe = trailTheme.subscribe((value) => {
			theme = value;
		});

		const fadeLoop = () => {
			dots = dots
				.map((dot) => ({
					...dot,
					size: dot.size * 0.988,
					opacity: dot.opacity * 0.94
				}))
				.filter((dot) => dot.opacity > 0.03);

			raf = requestAnimationFrame(fadeLoop);
		};

		window.addEventListener('mousemove', handleMove, { passive: true });
		fadeLoop();

		return () => {
			window.removeEventListener('mousemove', handleMove);
			cancelAnimationFrame(raf);
			unsubscribe();
		};
	});
</script>

<div class="pointer-events-none fixed inset-0 z-9999 overflow-hidden">
	{#each dots as dot (dot.id)}
		<div
			class="absolute rounded-full blur-[18px]"
			style={`left:${dot.x - dot.size / 2}px; top:${dot.y - dot.size / 2}px; width:${dot.size}px; height:${dot.size}px; opacity:${dot.opacity}; background:${dot.primary};`}
		></div>

		<div
			class="absolute rounded-full blur-[10px]"
			style={`left:${dot.x - dot.size / 2.8}px; top:${dot.y - dot.size / 2.8}px; width:${dot.size / 1.8}px; height:${dot.size / 1.8}px; opacity:${Math.min(dot.opacity * 1.08, 0.82)}; background:${dot.secondary};`}
		></div>

		<div
			class="absolute rounded-full blur-xs"
			style={`left:${dot.x - dot.size / 8}px; top:${dot.y - dot.size / 8}px; width:${dot.size / 3.6}px; height:${dot.size / 3.6}px; opacity:${Math.min(dot.opacity * 1.2, 0.95)}; background:${dot.core};`}
		></div>
	{/each}
</div>