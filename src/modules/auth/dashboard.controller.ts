import { Controller, Get, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';

@Controller('dashboard')
export class DashboardController {
  @Get()
  index(@Req() req: Request, @Res() res: Response) {
    const usuario = (req.session as any).usuario;
    if (!usuario) return res.redirect('/auth/login');
    return res.render('dashboard/index', { title: 'Dashboard - TaskFlow', usuario });
  }
}
