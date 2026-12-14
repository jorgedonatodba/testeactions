import express from 'express';

const app = express();
app.use(express.json());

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

export { app };