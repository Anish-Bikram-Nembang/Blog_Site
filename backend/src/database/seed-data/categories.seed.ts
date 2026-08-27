import { PoolClient } from "pg";
import { CategoryEntity } from "../types/category.entity.js";

export default async function seedCategories({ pg }: { pg: PoolClient }): Promise<CategoryEntity[]> {
  const categories = ['Projects', 'Computer Science', 'Personal', 'Books'];
  const result = await pg.query<CategoryEntity>(`
      INSERT INTO categories (name)
      VALUES ($1), ($2), ($3), ($4)
      RETURNING
      category_id AS "categoryId",
      name,
      created_at AS "createdAt",
      updated_at AS "updatedAt"
  `, categories);
  return result.rows;
}
