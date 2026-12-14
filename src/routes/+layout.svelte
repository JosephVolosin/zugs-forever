<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="h-18 bg-gray-900">
    <div class="flex h-full items-center pl-4 text-4xl text-neutral-300 font-bold">
        <div class="text-green-700">Zugs</div>Forever
    </div>
</div>
{@render children()}
