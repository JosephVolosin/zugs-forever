<script lang="ts">
    import {
        formatDate,
        getMessageForFeedItem
    } from '#lib/util.js';

    import { invalidate } from '$app/navigation';

    let { data } = $props();
    const INVALIDATE_INTERVAL = 10_000;

    $effect(() => {
        const interval = setInterval(() => {
            invalidate('feed');
        }, INVALIDATE_INTERVAL);
        return () => clearInterval(interval);
    });

</script>

<div class="h-full bg-gray-800 text-neutral-200 mt-2">
    <div class="flex flex-col items-center justify-center gap-2">
        {#each data.feed as feedItem}
            <div class="flex w-[75%] min-h-12 rounded-xl bg-gray-700 items-center px-2 py-2">
                <div class="flex w-[25%] min-h-8 rounded-xl bg-gray-900 items-center justify-center text-center font-bold px-2">
                    {formatDate(feedItem.date)}
                </div>
                <div class="flex min-w-0 min-h-8 ml-2 rounded-xl bg-gray-900 w-[75%] px-2 items-center break-words">
                    {getMessageForFeedItem(feedItem)}
                </div>
            </div>
        {/each}
    </div>
</div>