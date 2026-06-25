import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Projeto, StatusProjeto } from './projeto.entity';
import { ProjetoUsuario, PapelProjeto } from './projeto-usuario.entity';
import { Usuario } from '../users/usuario.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Projeto)
    private projetoRepo: Repository<Projeto>,
    @InjectRepository(ProjetoUsuario)
    private pvRepo: Repository<ProjetoUsuario>,
    @InjectRepository(Usuario)
    private usuarioRepo: Repository<Usuario>,
  ) {}

  async listarPorUsuario(id_usuario: number): Promise<Projeto[]> {
    // Retorna projetos criados pelo usuário ou em que é membro
    const membros = await this.pvRepo.find({
      where: { id_usuario },
      relations: ['projeto'],
    });
    const idsProjetos = membros.map((m) => m.id_projeto);

    const query = this.projetoRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.criador', 'c')
      .where('p.id_usuario_criador = :id', { id: id_usuario });

    if (idsProjetos.length > 0) {
      query.orWhere('p.id_projeto IN (:...ids)', { ids: idsProjetos });
    }

    return query.orderBy('p.id_projeto', 'DESC').getMany();
  }

  async buscarPorId(id: number): Promise<Projeto> {
    const projeto = await this.projetoRepo.findOne({
      where: { id_projeto: id },
      relations: ['criador', 'membros', 'membros.usuario', 'tarefas'],
    });
    if (!projeto) throw new NotFoundException('Projeto não encontrado.');
    return projeto;
  }

  async criar(dados: Partial<Projeto>, id_usuario_criador: number): Promise<Projeto> {
    const projeto = this.projetoRepo.create({ ...dados, id_usuario_criador });
    const salvo = await this.projetoRepo.save(projeto);

    // Criador vira admin automaticamente
    await this.pvRepo.save({
      id_projeto: salvo.id_projeto,
      id_usuario: id_usuario_criador,
      papel_no_projeto: PapelProjeto.ADMIN,
    });

    return salvo;
  }

  async atualizar(id: number, dados: Partial<Projeto>, id_usuario: number): Promise<Projeto> {
    const projeto = await this.buscarPorId(id);
    await this.verificarAdmin(id, id_usuario);
    Object.assign(projeto, dados);
    return this.projetoRepo.save(projeto);
  }

  async excluir(id: number, id_usuario: number): Promise<void> {
    const projeto = await this.buscarPorId(id);
    if (projeto.id_usuario_criador !== id_usuario) {
      throw new ForbiddenException('Somente o criador pode excluir o projeto.');
    }
    await this.projetoRepo.remove(projeto);
  }

  async adicionarMembro(id_projeto: number, email: string, id_usuario_admin: number) {
    await this.verificarAdmin(id_projeto, id_usuario_admin);
    const usuario = await this.usuarioRepo.findOneBy({ email });
    if (!usuario) throw new NotFoundException('Usuário não encontrado.');

    const jaExiste = await this.pvRepo.findOneBy({ id_projeto, id_usuario: usuario.id_usuario });
    if (jaExiste) throw new ForbiddenException('Usuário já é membro deste projeto.');

    return this.pvRepo.save({ id_projeto, id_usuario: usuario.id_usuario, papel_no_projeto: PapelProjeto.MEMBRO });
  }

  async removerMembro(id_projeto: number, id_usuario_remover: number, id_usuario_admin: number) {
    const projeto = await this.buscarPorId(id_projeto);
    await this.verificarAdmin(id_projeto, id_usuario_admin);

    if (projeto.id_usuario_criador === id_usuario_remover) {
      throw new ForbiddenException('O criador do projeto não pode ser removido.');
    }

    await this.pvRepo.delete({ id_projeto, id_usuario: id_usuario_remover });
  }

  private async verificarAdmin(id_projeto: number, id_usuario: number) {
    const membro = await this.pvRepo.findOneBy({ id_projeto, id_usuario });
    if (!membro || membro.papel_no_projeto !== PapelProjeto.ADMIN) {
      throw new ForbiddenException('Somente administradores podem realizar esta ação.');
    }
  }
}
