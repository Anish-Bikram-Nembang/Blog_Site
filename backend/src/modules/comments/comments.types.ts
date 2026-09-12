import { CommentEntity } from "../../database/types/comment.entity.js";

export interface Comment extends CommentEntity {
  authorName: string;
  likeCount: number
  isLiked: boolean;
}

export type CommentRow = Comment & { total: number };

export interface CommentResponse {
  data: Comment[];
  meta: {
    total: number;
    hasNextPage: boolean;
    nextCursor: string | null;
  }
}
