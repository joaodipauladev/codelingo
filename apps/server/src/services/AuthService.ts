import prisma from '../database/prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

class AuthService {

 async register({ name, email, password }: any) {
  const userExists = await prisma.user.findUnique({
    where: { email }
  });

  if (userExists) {
    throw new Error('E-mail já cadastrado');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword
    }
  });

  const exercises = await prisma.exercise.findMany();

  await prisma.exerciseProgress.createMany({
    data: exercises.map((exercise) => ({
      userId: user.id,
      exerciseId: exercise.id,
      completed: false
    }))
  });

  return user;
}

  async login({ email, password }: any) {

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      throw new Error('Senha incorreta');
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      'secret_key',
      { expiresIn: '7d' }
    );

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        xp: user.xp,
        level: user.level,
        streak: user.streak
      },
      token
    };
  }
}

export default new AuthService();
