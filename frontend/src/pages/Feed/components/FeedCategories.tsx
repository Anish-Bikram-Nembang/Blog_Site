export default function FeedCategories({ categoryId, setCategoryId, categories }) {
    return <div className="h-[50px] flex items-center justify-evenly gap-2">
        <button
            className={categoryId === "" ? " text-accent border-b-2 border-accent h-[50px] cursor-pointer" : "h-[50px] cursor-pointer"}
            onClick={() => { setCategoryId("") }}
        >All</button>
        {
            categories.map(c => (
                <button
                    className={categoryId === c.categoryId ? " text-accent border-b-2 border-accent h-[50px] cursor-pointer" : "h-[50px] cursor-pointer"}
                    id={c.categoryId}
                    key={c.categoryId}
                    onClick={(e) => { setCategoryId(e.currentTarget.id) }}
                >{c.name}</button>
            ))
        }
    </div>

}
