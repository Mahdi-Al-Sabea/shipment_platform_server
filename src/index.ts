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
app.use(cors({ origin: "*"}));
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));


app.post('/signup', UserController.signUp);
app.post('/login', UserController.logIn);

app.get('/user', authenticateToken, ShipmentController.getUser);

app.put('/user/shipments/:id', authenticateToken, ShipmentController.updateShipment);
app.get('/user/shipments/:id', authenticateToken, ShipmentController.getShipment);
app.post('/user/shipments', authenticateToken, ShipmentController.createShipment);
app.delete('/user/shipments/:id', authenticateToken, ShipmentController.deleteShipment);
app.get('/user/shipments', authenticateToken, ShipmentController.getAllShipments);



/* 
app.get('/', (req: Request, res: Response) => res.json({ ok: true }));


app.post('/user', async (req: Request, res: Response) => {

const { email, password } = req.body;

try {
  const user = await db.User.create({ email, password });
  res.status(201).json(user);
} catch (error) {
  res.status(400).json({ error: 'Error creating user', details: error });
}


});



app.get('/user/:id', async (req: Request, res: Response) => {


try {
    const id = req.params.id ;
  const user = await db.User.findOne({ where: { id: id }, include: ['shipments'] });
  res.status(201).json(user);
} catch (error) {
  res.status(400).json({ error: 'Error fetching user', details: error });
}


});



app.post('/shipment', async (req: Request, res: Response) => {

const shipmentData = {
    waybill: req.body.waybill,
    customerName: req.body.customerName,
    customerPhone: req.body.customerPhone,
    customerAddress: req.body.customerAddress,
    destinationLatitude: req.body.destinationLatitude,
    destinationLongitude: req.body.destinationLongitude,
    userId: req.body.userId
}

try {
  const shipment = await db.Shipment.create(shipmentData);
  res.status(201).json(shipment);
} catch (error) {
  res.status(400).json({ error: 'Error creating shipment', details: error });
}


}); */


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
