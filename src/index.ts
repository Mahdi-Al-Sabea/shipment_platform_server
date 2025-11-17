import 'dotenv/config';
import express,{Request,Response} from 'express';
import sequelize from './database/sequelize';

const app = express();
app.use(express.json());

app.get('/', (req: Request, res: Response) => res.json({ ok: true }));


const port = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    app.listen(port, () => console.log(`Server listening on ${port}`));
  } catch (err) {
    console.error('Unable to connect to the database:', err);
  }
})();
