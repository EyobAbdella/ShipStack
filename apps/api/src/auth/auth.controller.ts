import type { Request, Response } from 'express';
import { Controller, Post, Get, Body, Req, Res } from '@nestjs/common';

@Controller('health')
export class AuthController {
  @Get()
  health(): { status: string } {
    return { status: 'ok' };
  }
}
