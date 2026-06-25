import { Controller, Post, Param, Body, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { CommentsService } from './comments.service';

@Controller('projetos/:projetoId/tarefas/:tarefaId/comentarios')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  async criar(
    @Param('projetoId') projetoId: string,
    @Param('tarefaId') tarefaId: string,
    @Body() body: { texto: string },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const usuario = (req.session as any).usuario;
    if (!usuario) return res.redirect('/auth/login');

    await this.commentsService.criar(+tarefaId, usuario.id, body.texto);
    return res.redirect(`/projetos/${projetoId}/tarefas/${tarefaId}`);
  }
}
