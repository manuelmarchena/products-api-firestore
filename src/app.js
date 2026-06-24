import express from 'express';
import cors from 'cors';

import indexRoutes from './routes/index.routes.js';
import productsRoutes from './routes/products.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', indexRoutes);
app.use('/api/products', productsRoutes);

export default app;
