import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { Tarefa } from './tarefa.entity';
import { Projeto } from '../projects/projeto.entity';
import { Usuario } from '../users/usuario.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tarefa, Projeto, Usuario])],
  controllers: [TasksController],
  providers: [TasksService],
  exports: [TasksService],
})
export class TasksModule {}
