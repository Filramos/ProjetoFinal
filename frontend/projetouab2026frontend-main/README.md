Projeto Final - Portal Academico de Gestao de Propostas
Unidade Curricular: Projeto Final, prova de conceito (Tarefa 5.2) Aluno: Filipe Ramos

Descricao do Projeto
Esta aplicacao e uma prova de conceito para a gestao de propostas de temas de projeto final. O sistema permite que docentes autenticados facam a gestao completa das suas propostas, enquanto utilizadores anonimos podem consultar a lista de docentes.

Estrutura do Repositorio
O projeto esta dividido em tres partes principais, conforme a estrutura de pastas:

backend: Servidor em Node.js e Express, utilizando Mongoose para ligacao ao MongoDB Atlas.

frontend: Aplicacao SPA desenvolvida em Vue.js.

baseDados: Ficheiros de suporte com dados de alunos e docentes.

Como Executar

1. Servidor (Back-End)
   Navegue ate a pasta: backend/projetouab2026backend-main.

Instale as dependencias: npm install.

Garante que o ficheiro .env contem as credenciais da base de dados.

Inicie o servidor: node app.js.

2. Interface (Front-End)
   Navegue ate a pasta: frontend/projetouab2026frontend-main.

Instale as dependencias: npm install.

Inicie a aplicacao: npm run serve.

Aceda no browser em: http://localhost:8080.

Requisitos Implementados
Autenticacao de utilizadores (Docentes) via JWT.

Listagem publica de docentes para utilizadores anonimos.

CRUD completo de propostas: Adicionar, Listar, Editar e Apagar.

Associacao de orientadores, coorientadores e alunos as propostas.

Base de dados persistente em cloud (MongoDB Atlas).
