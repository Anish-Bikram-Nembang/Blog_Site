import { describe, it, expect, jest } from '@jest/globals';
import createPostService, { generateSlug, PostServiceDeps } from './posts.service.js';
import { PostForFeed } from './posts.types.js';
import { NotFoundError } from '../../errors/errors.js';

describe('postService', () => {
  const postForFeed: PostForFeed = {
    postId: 'POST_ID',
    authorId: 'AUTHOR_ID',
    authorName: 'AUTHOR',
    categoryId: 'CATEGORY_ID',
    categoryName: 'CATEGORY',
    title: 'POST TITLE',
    slug: 'post-title',
    description: 'A post',
    likeCount: 4,
    isLiked: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }

  function makePostService(overrides?: Partial<jest.Mocked<PostServiceDeps['postRepository']>>) {
    const mockedPostRepository: jest.Mocked<PostServiceDeps['postRepository']> = {
      createPost: jest.fn(),
      getPostById: jest.fn(),
      getPostBySlug: jest.fn(),
      getFeed: jest.fn(),
      deletePost: jest.fn(),
      ...overrides
    }
    return {
      api: createPostService({ postRepository: mockedPostRepository }),
      mockedPostRepository,
    }
  }
  describe('getFeed', () => {
    it('should return data in the proper format', async () => {
      const { api, mockedPostRepository } = makePostService({
        getFeed: jest.fn<PostServiceDeps['postRepository']['getFeed']>().mockResolvedValue(Array.from({ length: 5 }, () => postForFeed))
      })
      const result = await api.getFeed({
      }, undefined);
      expect(result).toEqual({
        data: Array.from({ length: 5 }, () => postForFeed),
        meta: {
          hasNextPage: false,
          nextCursor: null,
        }
      })
      expect(mockedPostRepository.getFeed).toHaveBeenCalledWith({
      }, undefined);
    });
    it('should decode cursor correctly', async () => {
      const { api, mockedPostRepository } = makePostService({
        getFeed: jest.fn<PostServiceDeps['postRepository']['getFeed']>().mockResolvedValue([])
      });
      const cursor = {
        postId: postForFeed.postId,
        createdAt: postForFeed.createdAt
      }
      const cursorToPass = Buffer.from(JSON.stringify(cursor), 'utf-8').toString('base64');
      await api.getFeed({ cursor: cursorToPass }, undefined);
      expect(mockedPostRepository.getFeed).toHaveBeenCalledWith({ cursor }, undefined);
    })
    it('should return the first page and cursor when more than 10 posts exist', async () => {
      // this is so that the 10th cursor is unique and that service calculates the nextCursor with it
      const postsWithUniqueCreatedAtDate = Array.from({ length: 11 }, (_, index) => ({
        ...postForFeed,
        postId: `POST_ID_${index}`,
        createdAt: new Date(2024, 0, index + 1)
      }));
      const { api } = makePostService({
        getFeed: jest.fn<PostServiceDeps['postRepository']['getFeed']>().mockResolvedValue(postsWithUniqueCreatedAtDate)
      });

      const result = await api.getFeed({}, undefined);
      const cursor = {
        postId: postsWithUniqueCreatedAtDate[9].postId,
        createdAt: postsWithUniqueCreatedAtDate[9].createdAt
      }
      const cursorToRecieve = Buffer.from(JSON.stringify(cursor), 'utf-8').toString('base64');
      expect(result).toEqual({
        data: postsWithUniqueCreatedAtDate.slice(0, 10),
        meta: {
          hasNextPage: true,
          nextCursor: cursorToRecieve,
        }
      });
    })
    it('should pass all query, filter params to the repository method and compute page > 1 cases correctly', async () => {
      const { api, mockedPostRepository } = makePostService({
        getFeed: jest.fn<PostServiceDeps['postRepository']['getFeed']>().mockResolvedValue(Array.from({ length: 11 }, () => postForFeed))
      });
      const result = await api.getFeed({
        authorId: 'AUTHOR_ID',
        categoryId: 'CATEGORY_ID',
        search: 'SEARCH',
      }, 'CURRENT_USER_ID');
      expect(mockedPostRepository.getFeed).toHaveBeenCalledWith({
        authorId: 'AUTHOR_ID',
        categoryId: 'CATEGORY_ID',
        search: 'SEARCH',
      }, 'CURRENT_USER_ID');
      expect(result).toEqual({
        data: Array.from({ length: 10 }, () => postForFeed),
        meta: {
          hasNextPage: true,
          nextCursor: expect.any(String),
        }
      })
    });
    it('should correctly compute total = 0 cases', async () => {
      const { api, mockedPostRepository } = makePostService({
        getFeed: jest.fn<PostServiceDeps['postRepository']['getFeed']>().mockResolvedValue([]),
      });
      const result = await api.getFeed({
      }, undefined);
      expect(result).toEqual({
        data: [],
        meta: {
          nextCursor: null,
          hasNextPage: false,
        }
      })
      expect(mockedPostRepository.getFeed).toHaveBeenCalledWith({
      }, undefined)
    });
  });
  describe('createPost', () => {
    it('should generate slug and pass it to createPost repository method, and return the create post', async () => {
      const { api, mockedPostRepository } = makePostService({
        createPost: jest.fn<PostServiceDeps['postRepository']['createPost']>().mockResolvedValue({
          postId: 'POST_ID',
          authorId: 'AUTHOR_ID',
          categoryId: 'CATEGORY_ID',
          title: 'POST TITLE',
          slug: 'post-title',
          description: 'DESCRIPTION',
          content: 'CONTENT',
          createdAt: new Date(),
          updatedAt: new Date()
        })
      })
      const post = await api.createPost({
        authorId: 'AUTHOR_ID',
        title: 'POST TITLE',
        content: 'CONTENT',
        description: 'DESCRIPTION',
        categoryId: 'CATEGORY_ID'
      })
      expect(mockedPostRepository.createPost).toHaveBeenCalledWith({
        authorId: 'AUTHOR_ID',
        title: 'POST TITLE',
        content: 'CONTENT',
        description: 'DESCRIPTION',
        categoryId: 'CATEGORY_ID',
        slug: 'post-title'
      })
      expect(post).toEqual({
        postId: 'POST_ID',
        authorId: 'AUTHOR_ID',
        categoryId: 'CATEGORY_ID',
        title: 'POST TITLE',
        slug: 'post-title',
        description: 'DESCRIPTION',
        content: 'CONTENT',
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date)
      })

    })
  });
  describe('deletePost', () => {
    it('should throw NotFoundError if repo returns null', async () => {
      const { api, mockedPostRepository } = makePostService({
        deletePost: jest.fn<PostServiceDeps['postRepository']['deletePost']>().mockResolvedValue(null)
      })
      await expect(api.deletePost('POST_ID', 'AUTHOR_ID')).rejects.toThrow(NotFoundError);
      expect(mockedPostRepository.deletePost).toHaveBeenCalledWith('POST_ID', 'AUTHOR_ID');

    })
  })
});

describe('generateSlug', () => {
  it('should correctly normalize the title remove whitespace and lowercase it', () => {
    const slug = generateSlug('This is My     Title');
    expect(slug).toBe('this-is-my-title');
  })
})
