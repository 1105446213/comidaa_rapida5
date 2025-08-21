const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const RESPONSES_FILE = path.join(__dirname, 'responses.json');

function readResponses() {
  try {
    const data = fs.readFileSync(RESPONSES_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (e) {
    return [];
  }
}

function writeResponses(responses) {
  fs.writeFileSync(RESPONSES_FILE, JSON.stringify(responses, null, 2));
}

app.post('/responder', (req, res) => {
  const payload = req.body || {};
  const entry = { ...payload, fecha: new Date().toISOString() };
  const responses = readResponses();
  responses.push(entry);
  writeResponses(responses);
  res.json({ mensaje: '¡Gracias! Tu respuesta fue registrada.' });
});

app.get('/respuestas', (req, res) => {
  const responses = readResponses();
  res.json(responses);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});