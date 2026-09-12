import { CommentEntity } from "../../database/types/comment.entity.js";
import { NotFoundError } from "../../errors/errors.js";
import { CommentRepository } from "./comments.repository.js"
import { CommentResponse } from "./comments.types.js";

export interface CommentServiceDeps {
  commentRepository: {
    getCommentsByPostId: CommentRepository['getCommentsByPostId'];
    postComment: CommentRepository['postComment'];
    deleteComment: CommentRepository['deleteComment'];
  }
}
export interface CommentService {
  getCommentsByPostId({ postId, cursor }: { postId: string, cursor?: string }, currentUserId: undefined | string): Promise<CommentResponse>;
  postComment({ postId, authorId, content }: { postId: string, authorId: string, content: string }): Promise<CommentEntity>;
  deleteComment(commentId: string, authorId: string): Promise<CommentEntity>;

}
export default function createCommentService(deps: CommentServiceDeps): CommentService {
  return {
    async getCommentsByPostId({ postId, cursor }, currentUserId) {
      const cursorArray = []
      if (cursor) {
        cursorArray.push(JSON.parse(Buffer.from(cursor, 'base64').toString()));
      }

      const comments = await deps.commentRepository.getCommentsByPostId({ postId, cursor: cursor ? cursorArray[0] : undefined }, currentUserId);
      const hasNextPage = comments.length > 10;
      const strippedComments = hasNextPage ? comments.slice(0, 10).map(({ total, ...comment }) => comment) : comments.map(({ total, ...comment }) => comment);

      const nextCursor = !hasNextPage
        ? null
        : Buffer.from(JSON.stringify({
          commentId: strippedComments[strippedComments.length - 1].commentId,
          createdAt: strippedComments[strippedComments.length - 1].createdAt,

        }), 'utf-8').toString('base64');

      const total = comments[0]?.total ?? 0;

      const response = {
        data: comments.map((c) => {
          const { total, ...comment } = c;
          return comment;
        }),
        meta: {
          total,
          nextCursor,
          hasNextPage,
        }
      }
      return response;
    },
    postComment({ postId, authorId, content }) {
      return deps.commentRepository.postComment({ postId, authorId, content });
    },
    async deleteComment(commentId: string, authorId: string) {
      const result = await deps.commentRepository.deleteComment(commentId, authorId);
      if (!result) {
        throw new NotFoundError("Comment not found");
      }
      return result
    }
  }
}

