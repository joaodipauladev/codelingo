import { Router } from 'express';

import authRoutes from './auth.routes';
import exerciseRoutes from './exercise.routes';
import userRoutes from './user.routes';

const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/exercises', exerciseRoutes);
routes.use('/users', userRoutes);

export default routes;