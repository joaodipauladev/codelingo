import { Request, Response } from 'express';
import AuthService from '../services/AuthService';

class AuthController {

  async register(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body;

      const user = await AuthService.register({
        name,
        email,
        password
      });

      return res.status(201).json(user);

    } catch (error: any) {
      return res.status(400).json({
        error: error.message
      });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const result = await AuthService.login({
        email,
        password
      });

      return res.json(result);

    } catch (error: any) {
      return res.status(400).json({
        error: error.message
      });
    }
  }

}

export default new AuthController();