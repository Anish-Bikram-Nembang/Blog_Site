import { RefreshSessionEntity } from "../../database/types/refresh-sessions.entity.js";
import { Queryable } from "../../shared/types/queryable.js";

export default function createAuthRepository(deps: {
  db: Queryable
}) {
  return {
    async createRefreshSession({ userId, id, expiresAt }: { userId: string, id: string, expiresAt: Date }) {
      const result = await deps.db.query<RefreshSessionEntity>(`
        INSERT INTO refresh_sessions
        (id, user_id, expires_at)
        VALUES ($1, $2, $3)
        RETURNING id,
        user_id AS "userId",
        created_at AS "createdAt",
        expires_at AS "expiresAt",
        revoked_at AS "revokedAt"
    `, [id, userId, expiresAt])
      return result.rows[0];

    }
  }

}
