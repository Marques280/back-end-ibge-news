
const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const app = express();

const PORT = process.env.PORT || 3001;

// Caminho do banco de dados.
// No Railway, configure DB_PATH para /data/registros.db
const DB_PATH = process.env.DB_PATH ||
  path.join(__dirname, 'registros.db');

// Cria a pasta do banco caso ainda não exista.
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

// Conexão com SQLite.
const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS registros (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    noticia_id INTEGER NOT NULL,
    titulo TEXT NOT NULL,
    data_publicacao TEXT,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    criado_em TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

// Middlewares.
app.use(cors());
app.use(express.json({ limit: '20kb' }));

// Validação dos dados.
function validarDados(dados) {
  const {
    noticiaId,
    titulo,
    dataPublicacao,
    latitude,
    longitude
  } = dados || {};

  if (
    !Number.isSafeInteger(noticiaId) ||
    noticiaId <= 0 ||
    typeof titulo !== 'string' ||
    !titulo.trim() ||
    titulo.length > 500 ||
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180 ||
    (dataPublicacao != null &&
      typeof dataPublicacao !== 'string')
  ) {
    return false;
  }

  return true;
}

// Rota inicial.
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API IBGE News funcionando!',
    rotas: [
      'GET /registros',
      'GET /registros/:id',
      'POST /registros',
      'PUT /registros/:id',
      'DELETE /registros/:id'
    ]
  });
});

// Verificação de funcionamento.
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// CREATE - Cadastrar registro.
app.post('/registros', (req, res) => {
  try {
    if (!validarDados(req.body)) {
      return res.status(400).json({
        erro: 'Dados inválidos.'
      });
    }

    const {
      noticiaId,
      titulo,
      dataPublicacao,
      latitude,
      longitude
    } = req.body;

    const result = db.prepare(`
      INSERT INTO registros (
        noticia_id,
        titulo,
        data_publicacao,
        latitude,
        longitude
      )
      VALUES (?, ?, ?, ?, ?)
    `).run(
      noticiaId,
      titulo.trim(),
      dataPublicacao || null,
      latitude,
      longitude
    );

    return res.status(201).json({
      id: Number(result.lastInsertRowid),
      mensagem: 'Registro salvo com sucesso.'
    });

  } catch (error) {
    console.error('Erro ao cadastrar:', error);

    return res.status(500).json({
      erro: 'Erro interno ao cadastrar registro.'
    });
  }
});

// READ - Listar todos os registros.
app.get('/registros', (req, res) => {
  try {
    const registros = db.prepare(`
      SELECT * FROM registros
      ORDER BY id DESC
      LIMIT 100
    `).all();

    return res.json(registros);

  } catch (error) {
    console.error('Erro ao listar:', error);

    return res.status(500).json({
      erro: 'Erro ao consultar registros.'
    });
  }
});

// READ - Consultar um registro específico.
app.get('/registros/:id', (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido.'
      });
    }

    const registro = db.prepare(`
      SELECT * FROM registros WHERE id = ?
    `).get(id);

    if (!registro) {
      return res.status(404).json({
        erro: 'Registro não encontrado.'
      });
    }

    return res.json(registro);

  } catch (error) {
    console.error('Erro ao consultar:', error);

    return res.status(500).json({
      erro: 'Erro ao consultar registro.'
    });
  }
});

// UPDATE - Editar registro.
app.put('/registros/:id', (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido.'
      });
    }

    if (!validarDados(req.body)) {
      return res.status(400).json({
        erro: 'Dados inválidos.'
      });
    }

    const existente = db.prepare(`
      SELECT id FROM registros WHERE id = ?
    `).get(id);

    if (!existente) {
      return res.status(404).json({
        erro: 'Registro não encontrado.'
      });
    }

    const {
      noticiaId,
      titulo,
      dataPublicacao,
      latitude,
      longitude
    } = req.body;

    db.prepare(`
      UPDATE registros
      SET noticia_id = ?,
          titulo = ?,
          data_publicacao = ?,
          latitude = ?,
          longitude = ?
      WHERE id = ?
    `).run(
      noticiaId,
      titulo.trim(),
      dataPublicacao || null,
      latitude,
      longitude,
      id
    );

    return res.json({
      mensagem: 'Registro atualizado com sucesso.'
    });

  } catch (error) {
    console.error('Erro ao editar:', error);

    return res.status(500).json({
      erro: 'Erro interno ao atualizar registro.'
    });
  }
});

// DELETE - Excluir registro.
app.delete('/registros/:id', (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: 'ID inválido.'
      });
    }

    const result = db.prepare(`
      DELETE FROM registros WHERE id = ?
    `).run(id);

    if (result.changes === 0) {
      return res.status(404).json({
        erro: 'Registro não encontrado.'
      });
    }

    return res.json({
      mensagem: 'Registro excluído com sucesso.'
    });

  } catch (error) {
    console.error('Erro ao excluir:', error);

    return res.status(500).json({
      erro: 'Erro interno ao excluir registro.'
    });
  }
});

// Rota para endpoints inexistentes.
app.use((req, res) => {
  res.status(404).json({
    erro: 'Rota não encontrada.'
  });
});

// Inicialização do servidor.
app.listen(PORT, '0.0.0.0', () => {
  console.log(`IBGE News API funcionando na porta ${PORT}`);
});

// Encerramento seguro.
function encerrar() {
  db.close();
  process.exit(0);
}

process.on('SIGTERM', encerrar);
process.on('SIGINT', encerrar);
