import express from 'express';
import cors from 'cors';

import indexRoutes from './routes/index.routes.js';
import productsRoutes from './routes/products.routes.js';
import authRoutes from './routes/auth.routes.js';
import { authenticateToken } from './middlewares/authentication.middleware.js';
import { notFound } from './middlewares/not-found.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', indexRoutes);
app.use('/auth', authRoutes);
app.use('/api/products', authenticateToken, productsRoutes);

app.use(notFound)

export default app;
