import { writable } from 'svelte/store';

export type TrailTheme = {
	primary: string;
	secondary: string;
	core: string;
};

export const trailTheme = writable<TrailTheme>({
	primary: 'rgba(34, 197, 94, 0.42)',
	secondary: 'rgba(16, 185, 129, 0.34)',
	core: 'rgba(220, 252, 231, 0.75)'
});