const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const app = express();
const db = new Database('registros.db');
db.pragma('journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS registros (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 noticia_id INTEGER NOT NULL,
 titulo TEXT NOT NULL,
 data_publicacao TEXT,
 latitude REAL NOT NULL,
 longitude REAL NOT NULL,
 criado_em TEXT NOT NULL DEFAULT (datetime('now'))
)`);
app.use(cors()); app.use(express.json({ limit: '20kb' }));
app.post('/registros', (req, res) => {
  const { noticiaId, titulo, dataPublicacao, latitude, longitude } = req.body || {};
  if (!Number.isSafeInteger(noticiaId) || noticiaId <= 0 || typeof titulo !== 'string' || !titulo.trim() || titulo.length > 500 || !Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180 || (dataPublicacao != null && typeof dataPublicacao !== 'string')) return res.status(400).json({ erro: 'Dados inválidos.' });
  const result = db.prepare('INSERT INTO registros (noticia_id,titulo,data_publicacao,latitude,longitude) VALUES (?,?,?,?,?)').run(noticiaId, titulo.trim(), dataPublicacao || null, latitude, longitude);
  return res.status(201).json({ id: result.lastInsertRowid, mensagem: 'Registro salvo.' });
});
app.get('/registros', (_req, res) => res.json(db.prepare('SELECT * FROM registros ORDER BY id DESC LIMIT 100').all()));
app.listen(3001, '0.0.0.0', () => console.log('Backend em http://localhost:3001'));
