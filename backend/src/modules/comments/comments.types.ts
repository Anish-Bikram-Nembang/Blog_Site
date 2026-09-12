import { CommentEntity } from "../../database/types/comment.entity.js";

export interface Comment extends CommentEntity {
  authorName: string;
  likeCount: number
  isLiked: boolean;
}


export interface CommentResponse {
  data: Comment[];
  meta: {
    hasNextPage: boolean;
    nextCursor: string | null;
  }
}
