import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from '../users/usuario.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepo: Repository<Usuario>,
  ) {}

  async cadastrar(nome: string, email: string, senha: string, confirmaSenha: string) {
    if (senha !== confirmaSenha) {
      throw new BadRequestException('As senhas não coincidem.');
    }

    const existe = await this.usuarioRepo.findOneBy({ email });
    if (existe) {
      throw new BadRequestException('Este e-mail já está cadastrado.');
    }

    const senha_hash = await bcrypt.hash(senha, 12);
    const usuario = this.usuarioRepo.create({ nome_completo: nome, email, senha_hash });
    return this.usuarioRepo.save(usuario);
  }

  async login(email: string, senha: string): Promise<Usuario> {
    const usuario = await this.usuarioRepo.findOneBy({ email });
    if (!usuario) {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaValida) {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }

    return usuario;
  }
}
