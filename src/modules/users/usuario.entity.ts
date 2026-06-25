import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Projeto } from '../projects/projeto.entity';
import { ProjetoUsuario } from '../projects/projeto-usuario.entity';
import { Tarefa } from '../tasks/tarefa.entity';
import { Comentario } from '../comments/comentario.entity';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id_usuario: number;

  @Column({ length: 150 })
  nome_completo: string;

  @Column({ unique: true, length: 150 })
  email: string;

  @Column({ length: 255 })
  senha_hash: string;

  @CreateDateColumn()
  data_cadastro: Date;

  // Projetos que criou
  @OneToMany(() => Projeto, (projeto) => projeto.criador)
  projetos: Projeto[];

  // Projetos em que é membro
  @OneToMany(() => ProjetoUsuario, (pu) => pu.usuario)
  membros: ProjetoUsuario[];

  // Tarefas sob sua responsabilidade
  @OneToMany(() => Tarefa, (tarefa) => tarefa.responsavel)
  tarefas: Tarefa[];

  // Comentários que escreveu
  @OneToMany(() => Comentario, (comentario) => comentario.autor)
  comentarios: Comentario[];
}
