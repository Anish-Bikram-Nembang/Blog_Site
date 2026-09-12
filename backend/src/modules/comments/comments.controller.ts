import { Response } from "express";
import commentService from "./index.js";
import { ValidationError } from "../../errors/errors.js";
import { AuthenticatedRequest, RequestAfterAttachUserMiddleware } from "../auth/auth.types.js";
import { requireString } from "../../shared/utils/typeValidators.js";

const commentController = {
  async getCommentsByPostId(req: RequestAfterAttachUserMiddleware, res: Response) {
    const cursor = req.query.cursor ? requireString(req.query.cursor) : undefined;

    const userId = req.user?.userId;
    const postId = requireString(req.params.postId, 'postId');
    const result = await commentService.getCommentsByPostId({ postId, cursor }, userId);
    res.send(result);
  },
  async postComment(req: AuthenticatedRequest, res: Response) {
    const postId = requireString(req.params.postId, 'postId');
    const authorId = req.user?.userId;
    const { content } = req.body;
    if (!content) {
      throw new ValidationError("Invalid content");
    }
    const result = await commentService.postComment({ postId, authorId, content });
    res.send(result);
  },
  async deleteComment(req: AuthenticatedRequest, res: Response) {
    const commentId = requireString(req.params.commentId, 'commentId');
    const authorId = req.user?.userId;
    await commentService.deleteComment(commentId, authorId);
    res.status(204).send();
  }
}
export default commentController;
