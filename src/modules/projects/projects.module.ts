import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { Projeto } from './projeto.entity';
import { ProjetoUsuario } from './projeto-usuario.entity';
import { Usuario } from '../users/usuario.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Projeto, ProjetoUsuario, Usuario])],
  controllers: [ProjectsController],
  providers: [ProjectsService],
  exports: [ProjectsService],
})
export class ProjectsModule {}
