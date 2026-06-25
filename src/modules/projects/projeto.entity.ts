import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Usuario } from '../users/usuario.entity';
import { ProjetoUsuario } from './projeto-usuario.entity';
import { Tarefa } from '../tasks/tarefa.entity';

export enum StatusProjeto {
  PLANEJAMENTO = 'planejamento',
  EM_ANDAMENTO = 'em_andamento',
  CONCLUIDO = 'concluido',
  CANCELADO = 'cancelado',
}

@Entity('projetos')
export class Projeto {
  @PrimaryGeneratedColumn()
  id_projeto: number;

  @Column({ length: 150 })
  nome: string;

  @Column({ type: 'text', nullable: true })
  descricao: string;

  @Column({ type: 'date', nullable: true })
  data_inicio: string;

  @Column({ type: 'date', nullable: true })
  data_termino: string;

  @Column({
    type: 'enum',
    enum: StatusProjeto,
    default: StatusProjeto.PLANEJAMENTO,
  })
  status: StatusProjeto;

  @Column()
  id_usuario_criador: number;

  @ManyToOne(() => Usuario, (usuario) => usuario.projetos)
  @JoinColumn({ name: 'id_usuario_criador' })
  criador: Usuario;

  @OneToMany(() => ProjetoUsuario, (pu) => pu.projeto)
  membros: ProjetoUsuario[];

  @OneToMany(() => Tarefa, (tarefa) => tarefa.projeto)
  tarefas: Tarefa[];
}
