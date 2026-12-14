import express from 'express';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/users', (req, res) => {
  const { email, name } = req.body ?? {};

  if (!email || !name) {
    return res.status(422).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'email and name are required'
      }
    });
  }

  return res.status(201).json({
    data: {
      id: 'usr_123',
      email,
      name
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.listen(PORT, () => console.log(`Aplicação em execução na porta ${PORT}`));

//export { app };