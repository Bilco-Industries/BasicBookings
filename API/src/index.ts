import express from 'express';
import path from 'path'
import { fileURLToPath } from 'url';
import { getEvents } from './handlers/getEvents';
import { eventSchema } from './validations/event';
import { z } from 'zod';
const app = express()
const port = process.env.PORT ?? 8080

const __filename = fileURLToPath(import.meta.url);   // absolute file path
const __dirname  = path.dirname(__filename);        // directory of the current file
const uiPath = path.join(__dirname, '../../client/dist');
console.log(`Serving UI from ${uiPath}`);

app.use(express.static(uiPath));

app.get('/events', async (req, res) => {
  
  const events = await getEvents(new Date(req.query.date));

  res.status(200)
  res.send(JSON.stringify(events));
})

app.post('/createEvent', async (req, res) => {
  const data = req.body;
  
  const event = eventSchema.parse(data);
  console.log(data);
  res.status(200)
});

app.get('/authChallenge', (req, res) => {
  const { pw } =  req.query;
  
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});