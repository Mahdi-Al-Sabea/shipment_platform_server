import 'dotenv/config';
import express,{Request,Response} from 'express';
import db from './models/index';
import UserController from './controllers/UserController';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import ShipmentController from './controllers/ShipmentController';
import authenticateToken from './middlewares/authMiddleware';
import cookieParser from "cookie-parser";

const app = express();
app.use(helmet());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));


app.post('/signup', UserController.signUp);
app.post('/login', UserController.logIn);
app.get('/checkAuth', authenticateToken, UserController.checkAuth);
app.post('/logout', authenticateToken, UserController.logout);

app.put('/user/shipments/:id', authenticateToken, ShipmentController.updateShipment);
app.get('/user/shipments/:id', authenticateToken, ShipmentController.getShipment);
app.post('/user/shipments', authenticateToken, ShipmentController.createShipment);
app.delete('/user/shipments/:id', authenticateToken, ShipmentController.deleteShipment);
app.get('/user/shipments', authenticateToken, ShipmentController.getAllShipments);





const port = process.env.PORT || 3000;

(async () => {
  try {
    await db.sequelize.authenticate();
    console.log('Database connected');
    app.listen(port, () => console.log(`Server listening on ${port}`));
  } catch (err) {
    console.error('Unable to connect to the database:', err);
  }
})();
