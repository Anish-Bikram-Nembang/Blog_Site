import createAuthService from "./auth.service.js";
import userService from "../users/index.js";
import config from "../../config.js"
import createAuthRepository from "./auth.repository.js";
import pool from "../../database/pool.service.js";

const authRepository = createAuthRepository({
  db: pool
})
const authService = createAuthService({
  config,
  userService,
  authRepository,
});

export default authService;
