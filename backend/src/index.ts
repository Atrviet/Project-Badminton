import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Badminton Booking API is running!' });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

// Handle cleanup on exit
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit();
});
