# TaskFlow

> Aplicação web para gerenciamento de projetos e tarefas para pequenas e médias equipes.

---

##  Descrição do Projeto

O **TaskFlow** é uma plataforma web desenvolvida para simplificar o gerenciamento de projetos e tarefas. Permite que equipes criem projetos, organizem tarefas, atribuam responsabilidades e acompanhem o progresso de cada atividade em um único lugar.

## Objetivo da Aplicação

Centralizar a comunicação e o fluxo de trabalho de equipes, fornecendo uma visão clara do que precisa ser feito, por quem e para quando — eliminando a necessidade de ferramentas dispersas.

##  Funcionalidades

- **Autenticação** — cadastro e login com senha criptografada (bcrypt)
- **Projetos** — criar, visualizar, editar e excluir projetos com status e prazos
- **Tarefas** — cadastrar tarefas com título, descrição, prioridade, status e data de vencimento
- **Membros** — adicionar e remover colaboradores de projetos por e-mail
- **Comentários** — discussão por comentários em cada tarefa

## Stack Tecnológica

| Camada | Tecnologia |
|--------|-----------|
| Framework | NestJS (Node.js + TypeScript) |
| Banco de Dados | MySQL + TypeORM |
| Template Engine | EJS + express-ejs-layouts |
| Autenticação | express-session + bcrypt |
| Estilo | CSS customizado |

## Estrutura do Projeto

```
taskflow/
├── src/
│   ├── modules/
│   │   ├── auth/          # Login, cadastro, dashboard
│   │   ├── users/         # Entidade e módulo de usuários
│   │   ├── projects/      # CRUD de projetos + membros
│   │   ├── tasks/         # CRUD de tarefas
│   │   └── comments/      # Comentários em tarefas
│   ├── app.module.ts
│   └── main.ts
├── views/                 # Templates EJS
│   ├── layouts/
│   ├── partials/
│   ├── auth/
│   ├── dashboard/
│   ├── projects/
│   └── tasks/
├── public/                # CSS e JS estáticos
├── .env.example
└── package.json
```

##  Como Rodar Localmente

### Pré-requisitos
- Node.js 18+
- MySQL rodando localmente

### Passo a Passo

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/taskflow.git
cd taskflow

# 2. Instale as dependências
npm install

# 3. Configure o ambiente
cp .env.example .env
# Edite o .env com suas credenciais do banco

# 4. Crie o banco de dados no MySQL
# CREATE DATABASE taskflow;

# 5. Inicie em modo desenvolvimento
npm run dev
```

A aplicação estará disponível em **http://localhost:3000**

> O TypeORM com `synchronize: true` criará as tabelas automaticamente na primeira execução.

## 👥 Integrantes

| Nome | Matrícula |
|------|-----------|
| Nicolas Gabriel Lopes Bandeira | — |

---

**Disciplina:** Programação Web II  
**Curso:** Superior de Tecnologia em Análise e Desenvolvimento de Sistemas  
**Instituição:** IFRO — Campus Ji-Paraná 
**Aluno:** Nicolas Gabriel Lopes Bandeira
**Professor:** João Eujácio Teixeira Junior  
**Ano:** 2025
