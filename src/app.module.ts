import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { CommentsModule } from './modules/comments/comments.module';
import { AccountModule } from './modules/account/account.module';
import { DashboardController } from './modules/auth/dashboard.controller';
import { Usuario } from './modules/users/usuario.entity';
import { Projeto } from './modules/projects/projeto.entity';
import { ProjetoUsuario } from './modules/projects/projeto-usuario.entity';
import { Tarefa } from './modules/tasks/tarefa.entity';
import { Comentario } from './modules/comments/comentario.entity';
import { Controller, Get, Req, Res } from '@nestjs/common';

@Controller()
class AppController {
  @Get()
  root(@Req() req: any, @Res() res: any) {
    if ((req.session as any)?.usuario) return res.redirect('/dashboard');
    return res.redirect('/auth/login');
  }
}

@Module({
  controllers: [AppController, DashboardController],
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 3306),
        username: config.get('DB_USER', 'root'),
        password: config.get('DB_PASS', ''),
        database: config.get('DB_NAME', 'taskflow'),
        entities: [Usuario, Projeto, ProjetoUsuario, Tarefa, Comentario],
        synchronize: true, // desligar 
        logging: config.get('NODE_ENV') === 'development',
      }),
    }),
    AuthModule,
    UsersModule,
    ProjectsModule,
    TasksModule,
    CommentsModule,
    AccountModule,
  ],
})
export class AppModule {}
