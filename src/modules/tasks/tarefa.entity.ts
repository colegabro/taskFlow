import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Projeto } from '../projects/projeto.entity';
import { Usuario } from '../users/usuario.entity';
import { Comentario } from '../comments/comentario.entity';

export enum StatusTarefa {
  A_FAZER = 'a_fazer',
  EM_ANDAMENTO = 'em_andamento',
  CONCLUIDA = 'concluida',
}

export enum PrioridadeTarefa {
  BAIXA = 'baixa',
  MEDIA = 'media',
  ALTA = 'alta',
}

@Entity('tarefas')
export class Tarefa {
  @PrimaryGeneratedColumn()
  id_tarefa: number;

  @Column({ length: 200 })
  titulo: string;

  @Column({ type: 'text', nullable: true })
  descricao: string;

  @Column({
    type: 'enum',
    enum: StatusTarefa,
    default: StatusTarefa.A_FAZER,
  })
  status: StatusTarefa;

  @Column({
    type: 'enum',
    enum: PrioridadeTarefa,
    default: PrioridadeTarefa.MEDIA,
  })
  prioridade: PrioridadeTarefa;

  @Column({ type: 'date', nullable: true })
  data_vencimento: string;

  @Column()
  id_projeto: number;

  @Column({ nullable: true })
  id_usuario_responsavel: number;

  @ManyToOne(() => Projeto, (projeto) => projeto.tarefas)
  @JoinColumn({ name: 'id_projeto' })
  projeto: Projeto;

  @ManyToOne(() => Usuario, (usuario) => usuario.tarefas, { nullable: true })
  @JoinColumn({ name: 'id_usuario_responsavel' })
  responsavel: Usuario;

  @OneToMany(() => Comentario, (comentario) => comentario.tarefa)
  comentarios: Comentario[];
}
