# 📰 IBGE NEWS — BACK-END

API REST desenvolvida para o aplicativo IBGE News, responsável pelo gerenciamento de registros de notícias associados a informações de localização geográfica.

---

## 🚀 TECNOLOGIAS UTILIZADAS

- Node.js 22
- Express
- SQLite
- Better-SQLite3
- CORS

---

## 📁 ESTRUTURA DO PROJETO

```text
back-end-ibge-news/
│
├── server.js
├── package.json
├── package-lock.json
└── registros.db
```

O banco de dados é criado automaticamente na primeira execução.

---

## ⚙️ INSTALAÇÃO

Clone o repositório:

```bash
git clone https://github.com/Marques280/back-end-ibge-news.git
```

Acesse a pasta:

```bash
cd back-end-ibge-news
```

Instale as dependências:

```bash
npm install
```

---

## ▶️ EXECUÇÃO DO SERVIDOR

Para iniciar a API, execute:

```bash
npm start
```

Por padrão, o servidor utiliza a porta 3001.

---

## 🔗 ROTAS DA API

### 1. Cadastrar registro

`POST /registros`

Permite cadastrar uma notícia associada à localização geográfica.

### 2. Listar registros

`GET /registros`

Retorna todos os registros cadastrados.

### 3. Consultar registro

`GET /registros/:id`

Retorna um registro específico pelo identificador.

### 4. Editar registro

`PUT /registros/:id`

Permite atualizar os dados de um registro existente.

### 5. Excluir registro

`DELETE /registros/:id`

Remove um registro pelo identificador.

### 6. Verificar funcionamento

`GET /health`

Verifica se a API está funcionando corretamente.

---

## 📦 EXEMPLO DE CADASTRO

Requisição POST:

```json
{
  "noticiaId": 1,
  "titulo": "Exemplo de notícia",
  "dataPublicacao": "2026-12-15",
  "latitude": -8.0476,
  "longitude": -34.8770
}
```

---

## 🗄️ BANCO DE DADOS

O projeto utiliza SQLite com a biblioteca Better-SQLite3.

A tabela registros possui os seguintes campos:

| Campo | Descrição |
|---|---|
| id | Identificador do registro |
| noticia_id | Identificador da notícia |
| titulo | Título da notícia |
| data_publicacao | Data de publicação |
| latitude | Latitude da localização |
| longitude | Longitude da localização |
| criado_em | Data de criação do registro |

---

## ☁️ HOSPEDAGEM — RAILWAY

O back-end está preparado para implantação na plataforma Railway.

Configurações:

- Node.js: 22
- Comando de instalação: `npm install`
- Comando de inicialização: `npm start`

Variáveis de ambiente:

```text
RAILPACK_NODE_VERSION=22
DB_PATH=/data/registros.db
```

É necessário configurar um Volume no Railway com o caminho `/data` para manter os dados do SQLite entre os deploys.

---

## 👩‍💻 AUTORIA

Projeto acadêmico IBGE News.

Desenvolvido com Node.js, Express e SQLite.
