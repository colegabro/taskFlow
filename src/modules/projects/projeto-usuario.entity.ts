import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Projeto } from './projeto.entity';
import { Usuario } from '../users/usuario.entity';

export enum PapelProjeto {
  ADMIN = 'admin',
  MEMBRO = 'membro',
}

@Entity('projetos_usuarios')
export class ProjetoUsuario {
  @PrimaryColumn()
  id_projeto: number;

  @PrimaryColumn()
  id_usuario: number;

  @Column({
    type: 'enum',
    enum: PapelProjeto,
    default: PapelProjeto.MEMBRO,
  })
  papel_no_projeto: PapelProjeto;

  @ManyToOne(() => Projeto, (projeto) => projeto.membros)
  @JoinColumn({ name: 'id_projeto' })
  projeto: Projeto;

  @ManyToOne(() => Usuario, (usuario) => usuario.membros)
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario;
}
