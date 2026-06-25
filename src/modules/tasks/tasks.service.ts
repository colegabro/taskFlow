import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tarefa } from './tarefa.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Tarefa)
    private tarefaRepo: Repository<Tarefa>,
  ) {}

  async listarPorProjeto(id_projeto: number): Promise<Tarefa[]> {
    return this.tarefaRepo.find({
      where: { id_projeto },
      relations: ['responsavel'],
      order: { id_tarefa: 'ASC' },
    });
  }

  async buscarPorId(id: number): Promise<Tarefa> {
    const tarefa = await this.tarefaRepo.findOne({
      where: { id_tarefa: id },
      relations: ['responsavel', 'projeto', 'comentarios', 'comentarios.autor'],
    });
    if (!tarefa) throw new NotFoundException('Tarefa não encontrada.');
    return tarefa;
  }

  async criar(dados: Partial<Tarefa>): Promise<Tarefa> {
    const tarefa = this.tarefaRepo.create(dados);
    return this.tarefaRepo.save(tarefa);
  }

  async atualizar(id: number, dados: Partial<Tarefa>): Promise<Tarefa> {
    const tarefa = await this.buscarPorId(id);
    Object.assign(tarefa, dados);
    return this.tarefaRepo.save(tarefa);
  }

  async excluir(id: number): Promise<void> {
    const tarefa = await this.buscarPorId(id);
    await this.tarefaRepo.remove(tarefa);
  }
}
