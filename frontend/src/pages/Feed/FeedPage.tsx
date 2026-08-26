import { useEffect, useState } from "react";
import useCategories from "../../shared/hooks/useCategories";
import Ledger from "./components/Ledger";
import SearchBar from "./components/SearchBar";
import useFeedPosts from "./hooks/useFeedPosts";
import FeedCategories from "./components/FeedCategories";

export default function FeedPage() {
    const [limit, setLimit] = useState(10);
    const [page, setPage] = useState(1);
    const [categoryId, setCategoryId] = useState('');

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setPage(1);
        }, 300)
        return () => clearTimeout(timer);
    }, [search]);

    const feedQuery = useFeedPosts({
        limit,
        categoryId,
        page,
        search: debouncedSearch
    })
    const categoriesQuery = useCategories();
    return (
        <div className="flex flex-col px-12">
            <div className="pt-2 font-serif font-semibold text-[24px]">Ledger</div>
            <div className="text-text-secondary text-[14px]"> A record of thoughts, in order.</div>
            <SearchBar value={search} onSearch={(e) => { setSearch(e.currentTarget.value) }} />
            {categoriesQuery.status === 'success' &&
                <FeedCategories categoryId={categoryId} setCategoryId={setCategoryId} categories={categoriesQuery.data.data} />
            }
            <Ledger />
        </div>
    )
}

