export default function LedgerEntry() {
    return (

        <div className="py-2 grid grid-cols-[60px_1fr] grid-rows-[auto_1fr] h-full w-full cursor-pointer hover:bg-light-surface-hover border-b-2 border-dotted border-border-light">
            <div className="flex items-center justify-center border-r border-border-light text-text-secondary text-[14px]"><strong>AUG</strong></div>
            <div className="flex items-center justify-start gap-2 px-2 text-text-secondary text-[14px]">
                <strong>ESSAY</strong>
                &#x2022;
                <div> 8 MIN READ</div>
            </div>
            <div className="flex items-start justify-center border-r border-border-light p-2 font-semibold font-serif text-[24px]">25</div>
            <div className="flex flex-col p-2">
                <div className="font-serif font-semibold text-[18px]">
                    On reading Notes from the Underground
                </div>
                <div className="text-text-secondary text-[14px]">
                    Dostoevsky writes from a place that refuses to be comfortable. These notes are me trying to understand what he does to the reader.
                </div>

            </div>
        </div>
    );
}
