export interface RefreshSessionEntity {
  id: string;
  userId: string;
  createdAt: Date;
  revokedAt: Date;
  expiresAt: Date;
}
