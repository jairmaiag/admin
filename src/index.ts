import express from 'express';
import dotenv from 'dotenv'; 
import route from './routes';

dotenv.config();

if(process.env.PORT === undefined) {
  console.error('PORT não está definido no arquivo .env');
  process.exit(1);
}

const PORT = process.env.PORT;

const app = express();
app.use(express.json());

app.use(route);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));