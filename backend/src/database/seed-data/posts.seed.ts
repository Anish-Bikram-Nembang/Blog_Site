import { faker } from "@faker-js/faker";
import config from "../../config.js";
import { Queryable } from "../../shared/types/queryable.js";
import { PostEntity } from "../types/post.entity.js";
import { CategoryEntity } from "../types/category.entity.js";

export default async function seedAdminPosts({ db, categories }: { db: Queryable, categories: CategoryEntity[] }): Promise<PostEntity[]> {
  const posts = Array.from({ length: 50 }, (_, i) => {
    const createdAt = new Date(Date.now() - i * 60000)
    const category = i < 5
      ? categories.find(c => c.name === 'Projects')
      : i < 10
        ? categories.find(c => c.name === 'Comp Sci')
        : i < 15
          ? categories.find(c => c.name === 'Personal')
          : i < 20
            ? categories.find(c => c.name === 'Books')
            : undefined
    return {
      authorId: config.adminId,
      title: `post_${i}`,
      slug: `post-${i}`,
      categoryId: category ? category.categoryId : null,
      description: faker.lorem.paragraph(2),
      content: faker.lorem.paragraph(Math.floor(Math.random() * 100)),
      createdAt
    }
  })
  const values = Array.from({ length: 50 }, (_, i) => {
    const j = i * 7;
    return `($${j + 1}, $${j + 2}, $${j + 3}, $${j + 4}, $${j + 5}, $${j + 6}, $${j + 7})`
  }).join(', ');
  const result = await db.query<PostEntity>(`
    INSERT INTO posts (author_id, title, slug, description, content, category_id, created_at)
    VALUES ${values}
    RETURNING
        post_id AS "postId",
        author_id AS "authorId",
        category_id AS "categoryId",
        created_at AS "createdAt",
        updated_at AS "updatedAt",
        title, slug, content, description
  `, posts.flatMap(obj => [obj.authorId, obj.title, obj.slug, obj.description, obj.content, obj.categoryId, obj.createdAt]));
  return result.rows;
}

