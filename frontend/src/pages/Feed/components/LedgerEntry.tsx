import { Link } from "react-router";
import resolveMonth from "../../../shared/utils/resolveMonth";
import type { FeedResponse } from "../hooks/useFeedPosts";

export default function LedgerEntry({ entry }: { entry: FeedResponse['data'][number] }) {
    const date = new Date(entry.createdAt);
    const day = date.getDate();
    const month = resolveMonth(date);
    return (

        <Link to={`/${entry.slug}`} className="block w-full">
            <div className="py-2 grid grid-cols-[60px_1fr] grid-rows-[auto_1fr] h-full w-full cursor-pointer hover:bg-light-surface-hover ">
                <div className="flex items-center justify-center border-r border-border-light text-text-secondary text-[14px]"><strong>{month}</strong></div>
                <div className="flex items-center justify-start gap-2 px-2 text-text-secondary text-[14px]">
                    <strong>{entry.categoryName}</strong>
                </div>
                <div className="flex items-start justify-center border-r border-border-light p-2 font-semibold font-serif text-[24px]">{day}</div>
                <div className="flex flex-col p-2">
                    <div className="font-serif font-semibold text-[18px]">
                        {entry.title}
                    </div>
                    <div className="text-text-secondary text-[14px]">
                        {entry.description}
                    </div>

                </div>
            </div>

        </Link>
    );
}
