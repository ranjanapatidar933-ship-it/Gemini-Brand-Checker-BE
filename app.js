import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import apiRoutes from './routes/apiRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.use(cors());

app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
}));

app.use('/api', apiRoutes);

app.get('/health', (req, res) => {
  res.json({ status: "ok", ts: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () =>
  console.log(`Backend running → http://localhost:${PORT}`)
);
