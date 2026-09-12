import { PostEntity } from "../../database/types/post.entity.js";

export interface CreatePostPayload {
  authorId: string;
  title: string;
  slug: string;
  content: string;
  categoryId?: string;
  description: string;
}
export type CreatePostRequest = Omit<CreatePostPayload, 'slug'>;

export interface Post extends PostEntity {
  authorName: string;
  categoryName: string | null;
  likeCount: number;
  commentCount: number;
  isLiked: boolean;
}

export type PostForFeed = Omit<Post, 'commentCount' | 'content'>;

export interface FeedResponse {
  data: PostForFeed[],
  meta: {
    nextCursor: string | null,
    hasNextPage: boolean
  }
}

