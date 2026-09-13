import { useQuery } from "@tanstack/react-query";
import config from "../../../shared/config";

export interface Post {
  authorName: string;
  categoryName: string | null;
  likeCount: number;
  commentCount: number;
  isLiked: boolean;
  postId: string;
  authorId: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  categoryId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export default function usePostDetail(slug: string | undefined) {
  return useQuery({
    queryKey: ['post', slug],
    queryFn: () => getPostDetail(slug),
    enabled: !!slug
  })
}

async function getPostDetail(slug: string | undefined): Promise<Post> {
  const result = await fetch(`${config.backendUrl}/posts/${slug}`);
  const post = await result.json();
  return post;
}
