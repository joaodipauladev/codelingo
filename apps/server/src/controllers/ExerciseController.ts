import { Request, Response } from 'express';
import ExerciseService from '../services/ExerciseService';

class ExerciseController {

  async list(req: Request, res: Response) {

    try {

      const userId = req.user.id;

      const course = req.query.course as string | undefined;

      const exercises =
        await ExerciseService.list(userId, course);

      return res.json(exercises);

    } catch (error: any) {

      return res.status(400).json({
        error: error.message
      });

    }

  }

  async answer(req: Request, res: Response) {

    try {

      const id = req.params.id as string;

      const { answer } = req.body;

      const userId = req.user.id;

      const result =
        await ExerciseService.checkAnswer(
          id,
          answer,
          userId
        );

      return res.json(result);

    } catch (error: any) {

      return res.status(400).json({
        error: error.message
      });

    }

  }

}

export default new ExerciseController();