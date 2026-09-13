import { Link, useParams } from "react-router"
import usePostDetail from "./hooks/usePostDetail";
import { ArrowLeft } from "lucide-react";
import resolveMonth from "../../shared/utils/resolveMonth";

export default function PostDetailPage() {
    const slug = useParams().slug;
    const postQuery = usePostDetail(slug);
    const isLoading = postQuery.status !== 'success';

    if (isLoading) {
        return <div> Loading... </div>
    }
    const post = postQuery.data;
    const postDate = new Date(post.createdAt);
    const year = postDate.getFullYear()
    const month = resolveMonth(postDate);
    const day = postDate.getDate();
    return (
        <div className="flex flex-col px-6 gap-2 md:px-12 lg:px-24">
            <div className="flex items-center justify-start text-text-secondary pt-4 pb-8">
                <Link to='/'>
                    <ArrowLeft size={24} />
                </Link>

            </div>
            <div className="px-4 flex items-center gap-2 text-text-secondary font-semibold text-[14px]">
                <div>{`${month} ${day}, ${year}`}
                </div>
                {post.categoryName && (
                    <div className="flex items-center gap-2">
                        <strong>&bull;</strong>
                        {post.categoryName}
                    </div>
                )}</div>
            <article className="prose lg:prose-xl">
                <h2 className="text-4xl md:text-4xl lg:text-6xl px-4 font-serif font-semibold">{post.title}</h2>
                <p className="px-4 mt-4 md:mt-6 lg:mt-8 whitespace-pre-wrap">
                    {post.content}
                </p>
            </article>
        </div>
    )
}
