import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Tarefa } from '../tasks/tarefa.entity';
import { Usuario } from '../users/usuario.entity';

@Entity('comentarios')
export class Comentario {
  @PrimaryGeneratedColumn()
  id_comentario: number;

  @Column({ type: 'text' })
  texto: string;

  @CreateDateColumn()
  data_hora: Date;

  @Column()
  id_tarefa: number;

  @Column()
  id_usuario_autor: number;

  @ManyToOne(() => Tarefa, (tarefa) => tarefa.comentarios)
  @JoinColumn({ name: 'id_tarefa' })
  tarefa: Tarefa;

  @ManyToOne(() => Usuario, (usuario) => usuario.comentarios)
  @JoinColumn({ name: 'id_usuario_autor' })
  autor: Usuario;
}
