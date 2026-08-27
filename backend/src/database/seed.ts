import pool from "./pool.service.js";
import seedAdmin from "./seed-data/admin.seed.js";
import seedUsers from "./seed-data/users.seed.js";
import seedCategories from "./seed-data/categories.seed.js";
import seedAdminPosts from "./seed-data/posts.seed.js";

async function seed() {
  const pg = await pool.connect();
  try {
    await pg.query('BEGIN');
    const admin = await seedAdmin({ pg });
    const users = await seedUsers({ db: pg });
    const categories = await seedCategories({ pg });
    const adminPosts = await seedAdminPosts({ db: pg, categories })
    await pg.query('COMMIT');
  } catch (e) {
    await pg.query('ROLLBACK');
    throw e;
  } finally {
    pg.release();
    await pool.end();
  }
}
await seed();
