import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import * as session from 'express-session';
import * as dotenv from 'dotenv';
import { AppModule } from './app.module';
import { initDatabase } from './config/init-database';

dotenv.config();

async function bootstrap() {
  // Cria o banco de dados se ainda não existir
  await initDatabase();

  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Configuração de views com EJS
  app.setViewEngine('ejs');
  app.setBaseViewsDir(join(__dirname, '..', 'views'));
  app.useStaticAssets(join(__dirname, '..', 'public'));


  const expressLayouts = require('express-ejs-layouts');
  app.use(expressLayouts);
  app.set('layout', 'layouts/main');

  // Sessão
  app.use(
    session({
      secret: process.env.SESSION_SECRET || 'taskflow_secret_dev',
      resave: false,
      saveUninitialized: false,
      cookie: {
        maxAge: 1000 * 60 * 60 * 24, // 1 dia
        httpOnly: true,
      },
    }),
  );

  const port = process.env.APP_PORT || 3000;
  await app.listen(port);
  console.log(`🚀 TaskFlow rodando em http://localhost:${port}`);
}

bootstrap();
