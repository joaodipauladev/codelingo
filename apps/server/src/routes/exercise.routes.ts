import { Router } from 'express';
import authMiddleware from '../middlewares/auth';
import ExerciseController from '../controllers/ExerciseController';

const routes = Router();

routes.use(authMiddleware);

routes.get('/', ExerciseController.list);

routes.post('/:id/answer', ExerciseController.answer);

export default routes;