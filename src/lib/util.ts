import type { FeedItem } from "../types";

const dateTime = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
});

export function uppercaseWords(text: string): string {
    return text
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

export function formatDate(value: string): string {
    return dateTime.format(new Date(value));
}

export function getMessageForFeedItem(feedItem: FeedItem): string {
    let feedMessage = feedItem.character;
    switch (feedItem.type) {
        case "boss_kill":
            feedMessage += " killed " + (feedItem.data?.boss ?? "Unknown") + "!";
            break;
        case "profession":
            const professionName = uppercaseWords(String(feedItem.data?.profession ?? "Unknown"))
            feedMessage += " achieve 300 " + professionName + "!";
            break;
        case "level60":
            feedMessage += " has hit level 60!";
            break;
        case "loot":
            const itemName = uppercaseWords(String(feedItem.data?.item_name ?? "Unknown"));
            feedMessage += " has looted '" + itemName + "'!";
            break;
        case "pvp_kill":
            const victimName = uppercaseWords(String(feedItem.data?.victim ?? "Unknown"));
            feedMessage += " has killed " + victimName + "!";
            break;
        case "pvp_death":
            const killerName = uppercaseWords(String(feedItem.data?.killer ?? "Unknown"));
            feedMessage += " was killed by " + killerName + "!";
            break;
        default:
    }

    return feedMessage;
}