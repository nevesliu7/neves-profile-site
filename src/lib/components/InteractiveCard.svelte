<script lang="ts">
	let { className = '', children } = $props();

	let mouseX = $state(0);
	let mouseY = $state(0);
	let isHovering = $state(false);

	function handleMove(event: MouseEvent) {
		const target = event.currentTarget as HTMLElement;
		const rect = target.getBoundingClientRect();
		mouseX = event.clientX - rect.left;
		mouseY = event.clientY - rect.top;
	}

	function handleEnter() {
		isHovering = true;
	}

	function handleLeave() {
		isHovering = false;
	}
</script>

<div
	role="presentation"
	class={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 hover:border-slate-300 ${className}`}
	onmousemove={handleMove}
	onmouseenter={handleEnter}
	onmouseleave={handleLeave}
>
	<div
		class="pointer-events-none absolute inset-0 transition-opacity duration-300"
		style={`opacity: ${isHovering ? 1 : 0}; background: radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(15, 23, 42, 0.08), transparent 40%);`}
	></div>

	<div class="relative z-10">
		{@render children?.()}
	</div>
</div>