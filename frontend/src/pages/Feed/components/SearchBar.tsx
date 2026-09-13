import { Search } from "lucide-react";
interface SearchBarProps {
    value: string;
    onSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function SearchBar({ value, onSearch }: SearchBarProps) {
    return (
        <div className="flex items-center justify-start w-full rounded-sm border border-border-light pl-4 mb-2 gap-2" >
            <Search className="text-text-secondary" size={14} strokeWidth={2} />
            <input className="w-full h-full py-2 focus:outline-none" value={value} onChange={onSearch} type="text" placeholder="Search entries..." />
        </div>
    )
}
