// auth/auth.controller.ts
import { Controller, Post, UseGuards, Request, Get, Res } from '@nestjs/common';
import type { Request as ExpressRequest, Response } from 'express';
import { AuthService } from './auth.service.js';
import { LocalAuthGuard } from './auth_guard/local-auth.guard.js';
import { GoogleAuthGuard } from './auth_guard/google-auth.guard.js';

type GoogleAuthenticatedRequest = ExpressRequest & {
  user: {
    googleId: string;
    email: string;
  };
};

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Request() req: ExpressRequest) {
    return this.authService.login(req.user);
  }


  // เพิ่มส่วนที่เกี่ยวกับ google
  @Get('google')
  @UseGuards(GoogleAuthGuard)
  async googleAuth(@Request() req: ExpressRequest) {
    // Initiates the Google OAuth process
  }

  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  async googleAuthRedirect(
    @Request() req: GoogleAuthenticatedRequest,
    @Res({passthrough: true}) res: Response,
  ) {
     const {accessToken}  = await this.authService.googleLogin(req);
    res.redirect('/users/profile');

    return { accessToken };

  }

}