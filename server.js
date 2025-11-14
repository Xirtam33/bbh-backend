require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rota principal - Genérica
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🌍 Plataforma de Negócios Internacionais',
    timestamp: new Date().toISOString(),
    status: 'em-desenvolvimento',
    version: '2.0.0'
  });
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '✅ Serviço Online',
    timestamp: new Date().toISOString()
  });
});

// Rota genérica para países
app.get('/api/countries', (req, res) => {
  res.json({
    success: true,
    countries: [
      'Brasil', 'Argentina', 'China', 'Índia', 'Rússia',
      'África do Sul', 'Emirados Árabes', 'Arábia Saudita'
    ]
  });
});

// Manter estrutura básica mas sem dados específicos
app.post('/api/auth/login', (req, res) => {
  res.status(503).json({
    success: false,
    message: 'Sistema em manutenção'
  });
});

app.post('/api/auth/register', (req, res) => {
  res.status(503).json({
    success: false,
    message: 'Sistema em manutenção'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🌍 Serviço Internacional rodando na porta ${PORT}`);
  console.log(`🛡️  Modo de proteção ativado`);
});
