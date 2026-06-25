import { Controller, Get, Post, Render, Req, Res, Param, Body } from '@nestjs/common';
import { Request, Response } from 'express';
import { TasksService } from './tasks.service';
import { StatusTarefa, PrioridadeTarefa } from './tarefa.entity';

@Controller('projetos/:projetoId/tarefas')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  private getUsuario(req: Request) {
    return (req.session as any).usuario;
  }

  @Get('nova')
  novaForm(@Param('projetoId') projetoId: string, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');
    return res.render('tasks/form', {
      title: 'Nova Tarefa - TaskFlow',
      tarefa: null,
      projetoId,
      statusOpcoes: Object.values(StatusTarefa),
      prioridadeOpcoes: Object.values(PrioridadeTarefa),
      erro: null,
      usuario,
    });
  }

  @Post()
  async criar(@Param('projetoId') projetoId: string, @Body() body: any, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    try {
      await this.tasksService.criar({ ...body, id_projeto: +projetoId });
      return res.redirect(`/projetos/${projetoId}`);
    } catch (e) {
      return res.render('tasks/form', {
        title: 'Nova Tarefa - TaskFlow',
        tarefa: null,
        projetoId,
        statusOpcoes: Object.values(StatusTarefa),
        prioridadeOpcoes: Object.values(PrioridadeTarefa),
        erro: e.message,
        usuario,
      });
    }
  }

  @Get(':id')
  async ver(@Param('projetoId') projetoId: string, @Param('id') id: string, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    const tarefa = await this.tasksService.buscarPorId(+id);
    return res.render('tasks/show', {
      title: `${tarefa.titulo} - TaskFlow`,
      tarefa,
      projetoId,
      usuario,
    });
  }

  @Post(':id/status')
  async atualizarStatus(@Param('projetoId') projetoId: string, @Param('id') id: string, @Body() body: { status: StatusTarefa }, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    await this.tasksService.atualizar(+id, { status: body.status });
    return res.redirect(`/projetos/${projetoId}`);
  }

  @Post(':id/excluir')
  async excluir(@Param('projetoId') projetoId: string, @Param('id') id: string, @Req() req: Request, @Res() res: Response) {
    const usuario = this.getUsuario(req);
    if (!usuario) return res.redirect('/auth/login');

    await this.tasksService.excluir(+id);
    return res.redirect(`/projetos/${projetoId}`);
  }
}
