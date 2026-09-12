import { describe, it, expect, jest } from '@jest/globals';
import createCommentService, { CommentServiceDeps } from './comments.service.js';
import { NotFoundError } from '../../errors/errors.js';
import { Comment } from './comments.types.js';

describe('commentService', () => {
  const comment: Comment = {
    postId: 'POST_ID',
    parentCommentId: null,
    likeCount: 1,
    isLiked: false,
    commentId: 'COMMENT_ID',
    authorId: 'AUTHOR_ID',
    authorName: 'AUTHOR',
    content: 'COMMENT',
    createdAt: new Date(),
    updatedAt: new Date(),

  }
  function makeCommentService(overrides?: Partial<jest.Mocked<CommentServiceDeps['commentRepository']>>) {
    const mockedCommentRepository: jest.Mocked<CommentServiceDeps['commentRepository']> = {
      getCommentsByPostId: jest.fn(),
      postComment: jest.fn(),
      deleteComment: jest.fn(),
      ...overrides
    }
    return {
      api: createCommentService({ commentRepository: mockedCommentRepository }),
      mockedCommentRepository
    }
  }
  describe('getCommentsByPostId', () => {
    it('should return data in proper format, and compute page = 1 case correctly', async () => {
      const { api, mockedCommentRepository } = makeCommentService({
        getCommentsByPostId: jest.fn<CommentServiceDeps['commentRepository']['getCommentsByPostId']>().mockResolvedValue(Array.from({ length: 5 }, () => comment))
      })
      const comments = await api.getCommentsByPostId({ postId: 'POST_ID' }, undefined);
      expect(comments).toEqual({
        data: Array.from({ length: 5 }, () => comment),
        meta: {
          hasNextPage: false,
          nextCursor: null,
        }
      })
      expect(mockedCommentRepository.getCommentsByPostId).toHaveBeenCalledWith({ postId: 'POST_ID' }, undefined);
    });
    it('should decode cursor correctly', async () => {
      const { api, mockedCommentRepository } = makeCommentService({
        getCommentsByPostId: jest.fn<CommentServiceDeps['commentRepository']['getCommentsByPostId']>().mockResolvedValue([])
      });
      const cursor = {
        commentId: comment.commentId,
        createdAt: comment.createdAt
      }
      const cursorToPass = Buffer.from(JSON.stringify(cursor), 'utf-8').toString('base64');
      await api.getCommentsByPostId({ postId: 'POST_ID', cursor: cursorToPass }, undefined);
      expect(mockedCommentRepository.getCommentsByPostId).toHaveBeenCalledWith({ postId: 'POST_ID', cursor }, undefined);
    })
    it('should return the first page and cursor when more than 10 comments exist', async () => {
      // this is so that the 10th cursor is unique and that service calculates the nextCursor with it
      const commentsWithUniqueCreatedAtDate = Array.from({ length: 11 }, (_, index) => ({
        ...comment,
        postId: `COMMENT_ID_${index}`,
        createdAt: new Date(2024, 0, index + 1)
      }));
      const { api } = makeCommentService({
        getCommentsByPostId: jest.fn<CommentServiceDeps['commentRepository']['getCommentsByPostId']>().mockResolvedValue(commentsWithUniqueCreatedAtDate)
      });

      const result = await api.getCommentsByPostId({ postId: 'POST_ID' }, undefined);
      const cursor = {
        commentId: commentsWithUniqueCreatedAtDate[9].commentId,
        createdAt: commentsWithUniqueCreatedAtDate[9].createdAt
      }
      const cursorToRecieve = Buffer.from(JSON.stringify(cursor), 'utf-8').toString('base64');
      expect(result).toEqual({
        data: commentsWithUniqueCreatedAtDate.slice(0, 10),
        meta: {
          hasNextPage: true,
          nextCursor: cursorToRecieve,
        }
      });
    })
    it('should correctly compute total = 0 cases', async () => {
      const { api, mockedCommentRepository } = makeCommentService({
        getCommentsByPostId: jest.fn<CommentServiceDeps['commentRepository']['getCommentsByPostId']>().mockResolvedValue([])
      })
      const comments = await api.getCommentsByPostId({ postId: 'POST_ID' }, undefined);
      expect(comments).toEqual({
        data: [],
        meta: {
          hasNextPage: false,
          nextCursor: null,
        }
      })
      expect(mockedCommentRepository.getCommentsByPostId).toHaveBeenCalledWith({ postId: 'POST_ID' }, undefined);
    })
  });
  describe('deleteComment', () => {
    it('should throw NotFoundError if repo returns null', async () => {
      const { api, mockedCommentRepository } = makeCommentService({
        deleteComment: jest.fn<CommentServiceDeps['commentRepository']['deleteComment']>().mockResolvedValue(null)
      })
      await expect(api.deleteComment('COMMENT_ID', 'AUTHOR_ID')).rejects.toThrow(NotFoundError);
      expect(mockedCommentRepository.deleteComment).toHaveBeenCalledWith('COMMENT_ID', 'AUTHOR_ID');
    });
  })

});
