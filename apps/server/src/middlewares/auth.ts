import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface TokenPayload {
  id: string;
}

export default function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {

  const authHeader = req.headers.authorization;

  if (!authHeader) {

    return res.status(401).json({
      error: 'Token não fornecido'
    });

  }

  const [, token] = authHeader.split(' ');

  try {

    const decoded = jwt.verify(
      token,
      'secret_key'
    ) as TokenPayload;

    req.user = {
      id: decoded.id
    };

    return next();

  } catch {

    return res.status(401).json({
      error: 'Token inválido'
    });

  }

}