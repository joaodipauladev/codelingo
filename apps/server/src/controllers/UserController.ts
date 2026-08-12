import { Request, Response } from 'express';

import UserService from '../services/UserService';

class UserController {

  async profile(req: Request, res: Response) {

    try {

      const userId = req.user.id;

      const user = await UserService.getProfile(
        userId
      );

      return res.json(user);

    } catch (error: any) {

      return res.status(400).json({
        error: error.message
      });

    }

  }

}

export default new UserController();