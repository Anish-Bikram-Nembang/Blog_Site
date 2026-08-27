import { useEffect, useState } from "react";
import useCategories from "../../shared/hooks/useCategories";
import Ledger from "./components/Ledger";
import SearchBar from "./components/SearchBar";
import useFeedPosts from "./hooks/useFeedPosts";
import FeedCategories from "./components/FeedCategories";

export default function FeedPage() {
    const [categoryId, setCategoryId] = useState('');

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 300)
        return () => clearTimeout(timer);
    }, [search]);

    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const options = {
        categoryId,
        search: debouncedSearch,
        nextCursor,
    }
    const feedQuery = useFeedPosts(options);
    const categoriesQuery = useCategories();
    const loading = !(feedQuery.status === 'success') || !(categoriesQuery.status === 'success');
    return (
        loading
            ? (
                <div>
                    Loading...
                </div>
            )
            : (
                < div className="flex flex-col px-12 py-8" >
                    <div className="pt-2 font-serif font-semibold text-[24px]">Ledger</div>
                    <div className="font-serif font-semibold text-text-secondary text-[14px] mb-4"> A record of thoughts, in order.</div>
                    <SearchBar value={search} onSearch={(e) => { setSearch(e.currentTarget.value) }} />
                    <FeedCategories categoryId={categoryId} setCategoryId={setCategoryId} categories={categoriesQuery.data.data} />
                    <Ledger entries={feedQuery.data.data} />
                    <button className={feedQuery.data.meta.hasNextPage ? 'disabled cursor-pointer' : 'cursor-pointer'}>Load more...</button>
                </div >
            )
    );
}

