import { Controller, Get, Post, Render, Req, Res, Param, Body, Delete } from '@nestjs/common';
import { Request, Response } from 'express';
import { ProjectsService } from './projects.service';
import { StatusProjeto } from './projeto.entity';

@Controller('projetos')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  private getUsuario(req: Request) {
    return (req.session as any).usuario;
  }

  @Get()
  async index(@Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    const projetos = await this.projectsService.listarPorUsuario(usuario.id);
    return res.render('projects/index', {
      title: 'Meus Projetos - TaskFlow',
      projetos,
      usuario,
    });
  }

  @Get('novo')
  novoForm(@Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');
    return res.render('projects/form', {
      title: 'Novo Projeto - TaskFlow',
      projeto: null,
      statusOpcoes: Object.values(StatusProjeto),
      erro: null,
      usuario,
    });
  }

  @Post()
  async criar(@Body() body: any, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    try {
      await this.projectsService.criar(body, usuario.id);
      return res.redirect('/projetos');
    } catch (e) {
      return res.render('projects/form', {
        title: 'Novo Projeto - TaskFlow',
        projeto: null,
        statusOpcoes: Object.values(StatusProjeto),
        erro: e.message,
        usuario,
      });
    }
  }

  @Get(':id')
  async ver(@Param('id') id: string, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    try {
      const projeto = await this.projectsService.buscarPorId(+id);
      return res.render('projects/show', {
        title: `${projeto.nome} - TaskFlow`,
        projeto,
        usuario,
      });
    } catch (e) {
      return res.redirect('/projetos');
    }
  }

  @Get(':id/editar')
  async editarForm(@Param('id') id: string, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    const projeto = await this.projectsService.buscarPorId(+id);
    return res.render('projects/form', {
      title: 'Editar Projeto - TaskFlow',
      projeto,
      statusOpcoes: Object.values(StatusProjeto),
      erro: null,
      usuario,
    });
  }

  @Post(':id/editar')
  async atualizar(@Param('id') id: string, @Body() body: any, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    try {
      await this.projectsService.atualizar(+id, body, usuario.id);
      return res.redirect(`/projetos/${id}`);
    } catch (e) {
      const projeto = await this.projectsService.buscarPorId(+id);
      return res.render('projects/form', {
        title: 'Editar Projeto - TaskFlow',
        projeto,
        statusOpcoes: Object.values(StatusProjeto),
        erro: e.message,
        usuario,
      });
    }
  }

  @Post(':id/excluir')
  async excluir(@Param('id') id: string, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    try {
      await this.projectsService.excluir(+id, usuario.id);
    } catch (_) {}
    return res.redirect('/projetos');
  }

  @Post(':id/membros')
  async adicionarMembro(@Param('id') id: string, @Body() body: { email: string }, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    try {
      await this.projectsService.adicionarMembro(+id, body.email, usuario.id);
    } catch (_) {}
    return res.redirect(`/projetos/${id}`);
  }

  @Post(':id/membros/:uid/remover')
  async removerMembro(@Param('id') id: string, @Param('uid') uid: string, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    try {
      await this.projectsService.removerMembro(+id, +uid, usuario.id);
    } catch (_) {}
    return res.redirect(`/projetos/${id}`);
  }
}
