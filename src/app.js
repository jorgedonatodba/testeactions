//const express = require('express');

import express from 'express';

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.set("view engine", "ejs");

const PORT = process.env.PORT || 8080;

const server = app.listen(PORT, () => console.log(`Aplicação em execução na porta ${PORT}`));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.post('/users', async (req, res) => {
  //const { email, name } = req.body ?? {};
  const email = req.body.email;
  const name = req.body.name;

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

/* app.timeOutDate = new Date().valueOf() + 1000*60*3; // 3 minutes from now, in ms

function quitIfTimedout(req, res, next){
  if(new Date().valueOf() > app.timeOutDate){
    logger.info('idle shutdown');
    process.exit();
  } else {
    app.timeOutDate = new Date().valueOf() + 1000*60*3; //reset
    next();
  }
};

app.all('*', quitIfTimedout); */

app.closeServer = () => {
  server.close();
};

export { app };