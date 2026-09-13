import { useInfiniteQuery } from "@tanstack/react-query";
import config from "../../../shared/config";
import type { Post } from "../../Post/hooks/usePostDetail";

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

export default function useFeedPosts(options: GetFeedOptions) {
  return useInfiniteQuery({
    initialPageParam: null as null | string,
    queryKey: ['feed', { ...options, nextCursor: undefined }],
    queryFn: ({ pageParam }) => getFeedPosts({ ...options, cursor: pageParam }),
    getNextPageParam: (lastPage) => lastPage.meta.nextCursor
  })
}
async function getFeedPosts(options: GetFeedOptions & { cursor: string | null }): Promise<FeedResponse> {
  const params = new URLSearchParams(
    Object.entries(options).filter(([, value]) => value !== null && value !== undefined && value !== '')
  );
  const query = params.toString();
  const result = await fetch(`${config.backendUrl}/posts${query ? '?' + params.toString() : ''}`, {
    method: 'GET'
  })
  const data = await result.json();
  return data;
}
