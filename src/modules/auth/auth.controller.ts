import { Controller, Get, Post, Body, Res, Req, Render } from '@nestjs/common';
import { Response, Request } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('cadastro')
  @Render('auth/cadastro')
  getCadastro() {
    return { title: 'Cadastro - TaskFlow', erro: null };
  }

  @Post('cadastro')
  async postCadastro(
    @Body() body: { nome: string; email: string; senha: string; confirma_senha: string },
    @Res() res: Response,
  ) {
    try {
      await this.authService.cadastrar(body.nome, body.email, body.senha, body.confirma_senha);
      return res.redirect('/auth/login?cadastro=ok');
    } catch (e) {
      return res.render('auth/cadastro', {
        title: 'Cadastro - TaskFlow',
        erro: e.message,
        layout: 'layouts/main',
      });
    }
  }

  @Get('login')
  @Render('auth/login')
  getLogin(@Req() req: Request) {
    return {
      title: 'Login - TaskFlow',
      erro: null,
      sucesso: (req.query as any).cadastro === 'ok'
        ? 'Cadastro realizado! Faça login.'
        : (req.query as any).conta === 'excluida'
        ? 'Sua conta foi excluída com sucesso.'
        : null,
    };
  }

  @Post('login')
  async postLogin(
    @Body() body: { email: string; senha: string },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    try {
      const usuario = await this.authService.login(body.email, body.senha);
      (req.session as any).usuario = {
        id: usuario.id_usuario,
        nome: usuario.nome_completo,
        email: usuario.email,
      };
      return res.redirect('/dashboard');
    } catch (e) {
      return res.render('auth/login', {
        title: 'Login - TaskFlow',
        erro: e.message,
        sucesso: null,
        layout: 'layouts/main',
      });
    }
  }

  @Get('logout')
  logout(@Req() req: Request, @Res() res: Response) {
    req.session.destroy(() => {
      res.redirect('/auth/login');
    });
  }
}
