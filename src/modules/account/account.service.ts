import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from '../users/usuario.entity';

@Injectable()
export class AccountService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepo: Repository<Usuario>,
  ) {}

  async buscarPorId(id: number): Promise<Usuario> {
    const usuario = await this.usuarioRepo.findOneBy({ id_usuario: id });
    if (!usuario) throw new NotFoundException('Usuário não encontrado.');
    return usuario;
  }

  async atualizarPerfil(id: number, nome: string, email: string): Promise<Usuario> {
    const usuario = await this.buscarPorId(id);

    // Verifica se o novo email já está em uso por outro usuário
    if (email !== usuario.email) {
      const existe = await this.usuarioRepo.findOneBy({ email });
      if (existe) throw new BadRequestException('Este e-mail já está em uso por outra conta.');
    }

    usuario.nome_completo = nome;
    usuario.email = email;
    return this.usuarioRepo.save(usuario);
  }

  async alterarSenha(id: number, senhaAtual: string, novaSenha: string, confirmaSenha: string): Promise<void> {
    if (novaSenha !== confirmaSenha) {
      throw new BadRequestException('A nova senha e a confirmação não coincidem.');
    }
    if (novaSenha.length < 6) {
      throw new BadRequestException('A nova senha deve ter pelo menos 6 caracteres.');
    }

    const usuario = await this.buscarPorId(id);
    const senhaValida = await bcrypt.compare(senhaAtual, usuario.senha_hash);
    if (!senhaValida) {
      throw new BadRequestException('Senha atual incorreta.');
    }

    usuario.senha_hash = await bcrypt.hash(novaSenha, 12);
    await this.usuarioRepo.save(usuario);
  }

  async excluirConta(id: number, senha: string): Promise<void> {
    const usuario = await this.buscarPorId(id);
    const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaValida) {
      throw new BadRequestException('Senha incorreta. A conta não foi excluída.');
    }
    await this.usuarioRepo.remove(usuario);
  }
}
