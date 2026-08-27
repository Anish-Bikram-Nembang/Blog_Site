import { UserEntity } from "../types/user.entity.js";
import bcrypt from "bcrypt";
import { Queryable } from "../../shared/types/queryable.js";

export default async function seedUsers({ db }: { db: Queryable }): Promise<Omit<UserEntity, 'hashedPassword'>[]> {
  const hashedPassword = await bcrypt.hash('password', 4);
  const users = Array.from({ length: 50 }, (_, i) => {
    return {
      username: `user_${i}`,
      email: `user_${i}email@seed.com`,
      hashedPassword
    }
  })
  const values = users.map((user) => `('${user.username}', '${user.email}', '${user.hashedPassword}' )`).join(", ");
  const result = await db.query<Omit<UserEntity, 'hashedPassword'>>(`
    INSERT INTO users (username, email, hashed_password)
    VALUES ${values}
    RETURNING
      user_id AS "userId",
      username,
      email,
      display_name AS "displayName",
      avatar_url AS "avatarUrl",
      created_at AS "createdAt",
      updated_at AS "updatedAt"
  `)
  return result.rows;
}

