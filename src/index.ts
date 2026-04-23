import 'dotenv/config';
import express from 'express';
import { mastraAgent } from './agents/mastraAgent';
const app = express();
app.use(express.json());

app.post('/chat', async (req, res) => {
  const { message } = req.body;
  const result = await mastraAgent.generate(message);
  res.json({ response: result.text });
});

app.listen(8080, () => console.log('Agente listo en puerto 8080'));
