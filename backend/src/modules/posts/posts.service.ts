import { CreatePostRequest, FeedResponse, Post } from "./posts.types.js"
import { PostRepository } from "./posts.repository.js"
import { NotFoundError } from "../../errors/errors.js"
import { PostEntity } from "../../database/types/post.entity.js"

export interface PostService {
  getFeed({ search, authorId, categoryId, cursor }: { search?: string, authorId?: string, categoryId?: string, cursor?: string }, currentUserId: string | undefined): Promise<FeedResponse>
  createPost(createPostPayload: CreatePostRequest): Promise<PostEntity>
  deletePost(postId: string, authorId: string): Promise<PostEntity>
  getPostById(postId: string, currentUserId: string | undefined): Promise<Post | null>
  getPostBySlug(slug: string, currentUserId: string | undefined): Promise<Post | null>
}
export interface PostServiceDeps {
  postRepository: {
    createPost: PostRepository['createPost'];
    getPostById: PostRepository['getPostById'];
    getPostBySlug: PostRepository['getPostBySlug'];
    getFeed: PostRepository['getFeed'];
    deletePost: PostRepository['deletePost'];
  }
}
export default function createPostService(deps: PostServiceDeps): PostService {
  return {
    async getFeed({ search, authorId, categoryId, cursor }, currentUserId) {
      const cursorArray = []
      if (cursor) {
        cursorArray.push(JSON.parse(Buffer.from(cursor, 'base64').toString()));
      }

      const posts = await deps.postRepository.getFeed({ search, authorId, categoryId, cursor: cursor ? cursorArray[0] : undefined }, currentUserId);

      const hasNextPage = posts.length > 10;
      const strippedPosts = hasNextPage ? posts.slice(0, 10).map(({ total, ...post }) => post) : posts.map(({ total, ...post }) => post);

      const nextCursor = !hasNextPage
        ? null
        : Buffer.from(JSON.stringify({
          postId: strippedPosts[strippedPosts.length - 1].postId,
          createdAt: strippedPosts[strippedPosts.length - 1].createdAt,

        }), 'utf-8').toString('base64');

      const total = posts[0]?.total ?? 0;

      return {
        data: strippedPosts,
        meta: {
          total,
          nextCursor,
          hasNextPage,
        }
      }
    },
    async createPost(createPostPayload) {
      const slug = generateSlug(createPostPayload.title);
      return deps.postRepository.createPost({ ...createPostPayload, slug });
    },
    async deletePost(postId, authorId) {
      const post = await deps.postRepository.deletePost(postId, authorId);
      if (!post) {
        throw new NotFoundError('Post not found');
      }
      return post;
    },
    async getPostById(postId, currentUserId) {
      return deps.postRepository.getPostById(postId, currentUserId);
    },
    async getPostBySlug(slug, currentUserId) {
      return deps.postRepository.getPostBySlug(slug, currentUserId);
    }

  }
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
