import { Request, Response } from "express";
import authService from "./index.js";

const authController = {
  async signup(req: Request, res: Response) {
    const result = await authService.signup(req.body);
    const { refreshToken, ...response } = result;
    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000
    })
    res.status(201).json(response);
  },

  async login(req: Request, res: Response) {
    const result = await authService.login(req.body);
    const { refreshToken, ...response } = result;
    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000
    })
    res.json(response);
  }
};

export default authController;
