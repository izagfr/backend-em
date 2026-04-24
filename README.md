# Backend EM - Parte 1

Esta é a primeira parte do aplicativo para a aula.

## Objetivo desta etapa

Nesta versão, os alunos irão:

- criar um servidor com Express
- habilitar o CORS
- criar uma rota padrão
- criar uma rota GET para retornar leituras em memória
- testar a API no navegador ou no Postman

## Instalação

No terminal, dentro da pasta do projeto, execute:

```bash
npm install
```

## Execução

Para iniciar o projeto:

```bash
npm start
```

Ou, em modo de desenvolvimento:

```bash
npm run dev
```

## Endpoints

### Rota inicial

```http
GET http://localhost:3000/
```

### Rota de leituras

```http
GET http://localhost:3000/api/leituras
```

## Observação didática

Nesta primeira parte ainda não existe conexão com banco de dados.
As leituras estão em um array fixo dentro do arquivo `src/server.js`.
Na próxima etapa, esse array poderá ser substituído por dados vindos do PostgreSQL.
