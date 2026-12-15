# 📰 IBGE News – Backend

API responsável por armazenar e consultar registros de notícias, incluindo informações de localização geográfica. O projeto utiliza Node.js, Express e SQLite para gerenciar os dados.

## 🚀 Tecnologias utilizadas

- **Node.js:** ambiente de execução JavaScript.
- **Express:** criação e gerenciamento das rotas da API.
- **SQLite:** banco de dados para armazenamento dos registros.
- **Better-SQLite3:** integração entre Node.js e SQLite.
- **CORS:** permite a comunicação entre o frontend e o backend.

## 📁 Estrutura do projeto

```text
backend/
├── server.js
├── package.json
├── package-lock.json
└── registros.db
```

O arquivo `registros.db` é criado automaticamente quando o servidor é executado pela primeira vez.

## ⚙️ Instalação

1. Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

2. Entre na pasta do projeto:

```bash
cd backend
```

3. Instale as dependências:

```bash
npm install
```

## ▶️ Como executar

Inicie o servidor com o comando:

```bash
npm start
```

O backend ficará disponível em:

```text
http://localhost:3001
```

## 🔗 Rotas da API

### 1. Cadastrar registro

**POST** `/registros`

Permite cadastrar uma notícia com suas informações de localização.

Exemplo de corpo da requisição:

```json
{
  "noticiaId": 1,
  "titulo": "Exemplo de notícia",
  "dataPublicacao": "2026-12-15",
  "latitude": -8.0476,
  "longitude": -34.8770
}
```

Resposta de sucesso:

```json
{
  "id": 1,
  "mensagem": "Registro salvo."
}
```

### 2. Listar registros

**GET** `/registros`

Retorna os registros cadastrados no banco de dados, ordenados do mais recente para o mais antigo, com limite de 100 registros.

## 🗄️ Banco de dados

O projeto utiliza SQLite e cria automaticamente a tabela `registros`, contendo os seguintes campos:

| Campo | Descrição |
|---|---|
| id | Identificador do registro |
| noticia_id | Identificador da notícia |
| titulo | Título da notícia |
| data_publicacao | Data de publicação |
| latitude | Latitude da localização |
| longitude | Longitude da localização |
| criado_em | Data de criação do registro |

## 🛡️ Validações

A API verifica os dados recebidos antes de salvar os registros, incluindo:

- Identificador válido da notícia.
- Título obrigatório, com limite de 500 caracteres.
- Latitude e longitude dentro dos limites permitidos.
- Formato válido dos campos enviados.

## 👩‍💻 Autoria

Projeto acadêmico desenvolvido utilizando Node.js e Express, com o objetivo de disponibilizar uma API para armazenamento e consulta de registros de notícias.

---

**Observação:** a versão atual do backend implementa cadastro (POST) e listagem (GET). As operações de edição (PUT) e exclusão (DELETE) ainda não estão implementadas.
