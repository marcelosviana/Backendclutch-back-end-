const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Erro ao conectar ao banco SQLite:', err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite.');
        // Nova tabela com a coluna 'evento' (ex: Abate, Morte, Normal)
        db.run(`CREATE TABLE IF NOT EXISTS bpm_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            bpm INTEGER NOT NULL,
            evento VARCHAR(50) DEFAULT 'Normal',
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);
    }
});

app.post('/api/bpm', (req, res) => {
    const { bpm, evento } = req.body;

    if (!bpm) {
        return res.status(400).json({ erro: 'O valor de BPM é obrigatório.' });
    }

    const sql = `INSERT INTO bpm_logs (bpm, evento) VALUES (?, ?)`;
    // Se não vier evento, salva como 'Normal'
    db.run(sql, [bpm, evento || 'Normal'], function(err) {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }
        console.log(`BPM salvo: ${bpm} | Evento no Jogo: ${evento || 'Normal'}`);
        res.status(201).json({ mensagem: 'Salvo com sucesso!' });
    });
});

// Rota GET: Entrega todo o histórico de batimentos e eventos para o Dashboard
app.get('/api/bpm/historico', (req, res) => {
    const sql = `SELECT * FROM bpm_logs ORDER BY id ASC`;
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ erro: err.message });
        }
        res.json(rows);
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});