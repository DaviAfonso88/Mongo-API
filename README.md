# 📘 Projeto de Estudos --- Node.js, Express, MongoDB, Mongoose e Módulos Nativos

## 📌 Sobre o Projeto

Este é um projeto de estudos desenvolvido para praticar conceitos
essenciais do ecossistema Node.js, incluindo: - Express.js\

- Mongoose e MongoDB Atlas\
- EJS como template engine\
- Operações CRUD\
- Servidor HTTP nativo\
- Uso de módulos nativos (`fs`, `path`, `http`)

O objetivo é consolidar conhecimentos fundamentais e criar uma pequena
API funcional integrada com um banco de dados e páginas renderizadas.

---

## 📁 Estrutura Geral do Projeto

### 🔹 1. **Servidor Express + CRUD com MongoDB**

Foi criado um servidor Express com rotas para manipular usuários no
banco MongoDB usando Mongoose.

**Funcionalidades:** - Listar todos os usuários\

- Buscar usuário por ID\
- Criar usuário\
- Atualizar usuário\
- Deletar usuário\
- Renderizar usuários em uma página EJS

---

### 🔹 2. **Views com EJS**

Foi utilizado o EJS para renderizar uma página mostrando os usuários
cadastrados no banco MongoDB.

**Arquivo importante:**\
`src/views/index.ejs`

---

### 🔹 3. **Conexão com MongoDB usando Mongoose**

O arquivo `connect.js` faz a conexão com o MongoDB Atlas utilizando
variáveis de ambiente.

---

### 🔹 4. **Modelo de Usuário (Mongoose Schema)**

O Model possui os campos: - firstName\

- lastName\
- email\
- password

Com validações de `required` e `minLength`.

---

### 🔹 5. **Módulo FS (File System)**

Foi usado o módulo nativo `fs` para: - Criar pastas\

- Criar arquivos\
- Adicionar conteúdo\
- Ler conteúdo

---

### 🔹 6. **Módulo Path**

Prática com métodos: - `basename`\

- `dirname`\
- `extname`\
- `parse`\
- `join`

---

### 🔹 7. **Servidor HTTP nativo**

Um servidor básico criado com `http.createServer()`:

Rotas: - `/home` → HTML simples\

- `/users` → JSON estático de usuários

---

## 🚀 Como rodar o projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Criar `.env`

```env
MONGODB_USERNAME=seu_usuario
MONGODB_PASSWORD=sua_senha
```

### 3. Rodar o servidor

```bash
node index.js
```

ou com nodemon:

```bash
npm install -g nodemon
nodemon index.js
```

---

## 📌 Tecnologias Utilizadas

- Node.js\
- Express.js\
- MongoDB Atlas\
- Mongoose\
- EJS\
- File System (fs)\
- Path\
- Servidor HTTP nativo

---

## 📚 Objetivo Educacional

Este projeto foi criado para: - Aprender CRUD completo com Express +
MongoDB\

- Praticar Mongoose e Schemas\
- Entender middleware e rotas\
- Usar views EJS\
- Trabalhar com módulos nativos do Node\
- Entender como funciona um servidor sem frameworks

---

## 👨‍💻 Desenvolvido por

<table>
  <tr>
    <td align="center">
      <a href="#">
         <img src="https://avatars.githubusercontent.com/u/89953265?v=4" width="100px;" alt="Foto de Davi Afonso no GitHub"/><br>
        <sub>
          <b>Davi Afonso</b>
        </sub>
      </a>
    </td>
</table>
