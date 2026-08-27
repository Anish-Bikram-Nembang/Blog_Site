import { AuthResponse, CreateRefreshSessionRequest, LoginRequest, SignUpRequest } from "./auth.types.js";
import bcrypt from "bcrypt";
import { UserService } from "../users/users.service.js"
import jwt from "jsonwebtoken"
import { UnauthorizedError } from "../../errors/errors.js";
import { RefreshSessionEntity } from "../../database/types/refresh-sessions.entity.js";

export interface AuthService {
  createRefreshSession(payload: CreateRefreshSessionRequest): Promise<RefreshSessionEntity>
  signup(payload: SignUpRequest): Promise<AuthResponse>
  login(payload: LoginRequest): Promise<AuthResponse>

}
export interface AuthDeps {
  userService: {
    findUserForAuth: UserService['findUserForAuth'];
    createUser: UserService['createUser'];
  };
  authRepository: {
    createRefreshSession(payload: CreateRefreshSessionRequest): Promise<RefreshSessionEntity>
  }
  config: {
    saltRounds: number;
    jwtSecret: string;
    jwtRefreshSecret: string;
  }

}
export default function createAuthService(deps: AuthDeps): AuthService {
  return {
    async signup(payload) {
      const hashedPassword = await bcrypt.hash(payload.password, deps.config.saltRounds)
      const user = await deps.userService.createUser({ username: payload.username, email: payload.email, hashedPassword });
      const accessToken = jwt.sign(
        { userId: user.userId, username: user.username },
        deps.config.jwtSecret,
        { expiresIn: '1d' })
      const refreshToken = jwt.sign(
        { userId: user.userId, username: user.username },
        deps.config.jwtRefreshSecret,
        { expiresIn: '30d' })

      return { user, accessToken, refreshToken };
    },
    async login(payload) {
      const existingUser = await deps.userService.findUserForAuth(payload.identifier);
      if (!existingUser) {
        throw new UnauthorizedError("Invalid credentials");
      }
      const match = await bcrypt.compare(payload.password, existingUser.hashedPassword);
      if (!match) {
        throw new UnauthorizedError("Invalid credentials");
      }
      const accessToken = jwt.sign(
        { userId: existingUser.userId, username: existingUser.username },
        deps.config.jwtSecret,
        { expiresIn: '1d' })

      const refreshToken = jwt.sign(
        { userId: existingUser.userId, username: existingUser.username },
        deps.config.jwtRefreshSecret,
        { expiresIn: '30d' })

      return {
        user: {
          userId: existingUser.userId,
          username: existingUser.username,
          email: existingUser.email,
          displayName: existingUser.displayName,
          avatarUrl: existingUser.avatarUrl,

        },
        accessToken,
        refreshToken
      }
    },
    async createRefreshSession(payload) {
      return deps.authRepository.createRefreshSession(payload);
    }
  }

}

