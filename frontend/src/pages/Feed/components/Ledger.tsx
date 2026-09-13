import type { FeedResponse } from "../hooks/useFeedPosts";
import LedgerEntry from "./LedgerEntry";

export default function Ledger({ entries }: { entries: FeedResponse['data'] }) {
    return (
        <div className="flex flex-col items-start w-full py-2">
            {entries.map(entry => <LedgerEntry entry={entry} />)}
        </div>
    );
}
