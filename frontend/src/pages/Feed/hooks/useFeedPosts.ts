import { useQuery } from "@tanstack/react-query";
import config from "../../../shared/config";

interface GetFeedOptions {
  search: string;
  categoryId?: string;
}
export interface FeedResponse {
  data: PostForFeed[],
  meta: {
    total: number,
    nextCursor: string | null,
    hasNextPage: boolean
  }
}
export type PostForFeed = Omit<Post, 'commentCount' | 'content'>;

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
export default function useFeedPosts(options: GetFeedOptions) {
  return useQuery({
    queryKey: ['feed', options],
    queryFn: () => getFeedPosts(options)
  })
}
async function getFeedPosts(options: GetFeedOptions): Promise<FeedResponse> {
  const params = new URLSearchParams(Object.entries(options));
  const query = params.toString();
  const result = await fetch(`${config.backendUrl}/posts${query ? '?' + params.toString() : ''}`, {
    method: 'GET'
  })
  const data = await result.json();
  return data;
}
