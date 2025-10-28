// dotenv betöltése a környezeti változókhoz
require('dotenv').config();

// Express alkalmazás inicializálása
const express = require('express');
const bodyParser = require('body-parser');
const http = require('http');
const { Server } = require('socket.io');
const Joi = require('joi');
const CommandEnum = require('./enum/CommandEnum');
const CallRequest = require('./commands/callrequest');
const CallResponse = require('./commands/callresponse');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(bodyParser.json());

// Parancsok validációs sémája
const commandSchema = Joi.object({
  command: Joi.string().valid(...Object.values(CommandEnum)).required(),
  data: Joi.array().items(Joi.object()).required()
});

// API végpont, amely fogadja a parancsokat
app.post('/api/docommand', (req, res) => {
  const { error } = commandSchema.validate(req.body);
  
  // Ha a kérés nem érvényes, hibaüzenet visszaküldése
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  // Call parancs végrehajtása
  if (req.body.command === CommandEnum.CALL) {
    const callRequest = new CallRequest(req.body.data[0].phone);

    // Itt lehetne végrehajtani a call logikát (pl. API hívás)
    const callResponse = new CallResponse(req.body.command, callRequest.phone);

    // Socket-on keresztüli JSON küldés
  io.emit('command', callResponse);
    res.status(200).json(callResponse);
  }

  // ... más parancsok kezelése itt
});

// Socket kommunikáció
io.on('connection', (socket) => {
  console.log('a felhasználó csatlakozott');
  
  socket.on('disconnect', () => {
    console.log('felhasználó leválasztva');
  });
});

// Port szám kinyerése a .env fájlból
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`A szerver a ${PORT}-os porton fut`);
});