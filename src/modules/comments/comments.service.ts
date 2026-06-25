import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comentario } from './comentario.entity';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comentario)
    private comentarioRepo: Repository<Comentario>,
  ) {}

  async criar(id_tarefa: number, id_usuario_autor: number, texto: string): Promise<Comentario> {
    const comentario = this.comentarioRepo.create({ id_tarefa, id_usuario_autor, texto });
    return this.comentarioRepo.save(comentario);
  }
}
