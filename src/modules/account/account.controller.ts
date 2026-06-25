import { Controller, Get, Post, Body, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { AccountService } from './account.service';

@Controller('conta')
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  private getUsuario(req: Request) {
    return (req.session as any).usuario;
  }

  @Get()
  async index(@Req() req: Request, @Res() res: Response) {
    const sessao = this.getUsuario(req);
    if (!sessao) return res.redirect('/auth/login');

    const usuario = await this.accountService.buscarPorId(sessao.id);
    return res.render('account/index', {
      title: 'Minha Conta - TaskFlow',
      usuario: sessao,
      perfil: usuario,
      erroPerfil: null,
      erroSenha: null,
      sucesso: null,
    });
  }

  @Post('perfil')
  async atualizarPerfil(
    @Body() body: { nome: string; email: string },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const sessao = this.getUsuario(req);
    if (!sessao) return res.redirect('/auth/login');

    try {
      const usuario = await this.accountService.atualizarPerfil(sessao.id, body.nome, body.email);

      // Atualiza a sessão com os novos dados
      (req.session as any).usuario = {
        id: usuario.id_usuario,
        nome: usuario.nome_completo,
        email: usuario.email,
      };

      return res.render('account/index', {
        title: 'Minha Conta - TaskFlow',
        usuario: (req.session as any).usuario,
        perfil: usuario,
        erroPerfil: null,
        erroSenha: null,
        sucesso: 'Perfil atualizado com sucesso!',
      });
    } catch (e) {
      const perfil = await this.accountService.buscarPorId(sessao.id);
      return res.render('account/index', {
        title: 'Minha Conta - TaskFlow',
        usuario: sessao,
        perfil,
        erroPerfil: e.message,
        erroSenha: null,
        sucesso: null,
      });
    }
  }

  @Post('senha')
  async alterarSenha(
    @Body() body: { senha_atual: string; nova_senha: string; confirma_senha: string },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const sessao = this.getUsuario(req);
    if (!sessao) return res.redirect('/auth/login');

    try {
      await this.accountService.alterarSenha(sessao.id, body.senha_atual, body.nova_senha, body.confirma_senha);
      const perfil = await this.accountService.buscarPorId(sessao.id);
      return res.render('account/index', {
        title: 'Minha Conta - TaskFlow',
        usuario: sessao,
        perfil,
        erroPerfil: null,
        erroSenha: null,
        sucesso: 'Senha alterada com sucesso!',
      });
    } catch (e) {
      const perfil = await this.accountService.buscarPorId(sessao.id);
      return res.render('account/index', {
        title: 'Minha Conta - TaskFlow',
        usuario: sessao,
        perfil,
        erroPerfil: null,
        erroSenha: e.message,
        sucesso: null,
      });
    }
  }

  @Post('excluir')
  async excluirConta(
    @Body() body: { senha_confirmacao: string },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const sessao = this.getUsuario(req);
    if (!sessao) return res.redirect('/auth/login');

    try {
      await this.accountService.excluirConta(sessao.id, body.senha_confirmacao);
      req.session.destroy(() => {
        res.redirect('/auth/login?conta=excluida');
      });
    } catch (e) {
      const perfil = await this.accountService.buscarPorId(sessao.id);
      return res.render('account/index', {
        title: 'Minha Conta - TaskFlow',
        usuario: sessao,
        perfil,
        erroPerfil: null,
        erroSenha: null,
        sucesso: null,
        erroDangerZone: e.message,
      });
    }
  }
}
