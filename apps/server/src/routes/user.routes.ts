import { Router } from 'express';

import UserController from '../controllers/UserController';

import authMiddleware from '../middlewares/auth';

const routes = Router();

routes.get(
  '/me',
  authMiddleware,
  UserController.profile
);

export default routes;