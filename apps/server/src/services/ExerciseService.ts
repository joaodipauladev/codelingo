import prisma from '../database/prisma';

class ExerciseService {

  async list(userId: string, course?: string) {
    let exercises = await prisma.exercise.findMany();

    if (course) {
      exercises = exercises.filter((e: any) => e.course === course);
    }

    const progress = await prisma.exerciseProgress.findMany({
      where: {
        userId
      }
    });

    return exercises.map((exercise) => {
      const progressItem = progress.find(
        (item) => item.exerciseId === exercise.id
      );

      return {
        ...exercise,
        completed: progressItem?.completed ?? false
      };
    });
  }

  async checkAnswer(
    id: string,
    answer: string,
    userId: string
  ) {
    const exercise = await prisma.exercise.findUnique({
      where: {
        id
      }
    });

    if (!exercise) {
      throw new Error('Exercício não encontrado');
    }

    const progressItem =
      await prisma.exerciseProgress.findUnique({
        where: {
          userId_exerciseId: {
            userId,
            exerciseId: id
          }
        }
      });

    if (progressItem?.completed) {
      return {
        correct: false,
        xpGained: 0,
        message: 'Você já completou esse exercício 🚫'
      };
    }

    const correct =
      answer.toLowerCase()
        .includes(exercise.title.toLowerCase());

    if (!correct) {
      return {
        correct: false,
        xpGained: 0,
        message: 'Resposta incorreta 😅'
      };
    }

    const user =
      await prisma.user.findUnique({
        where: {
          id: userId
        }
      });

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    const updatedXp =
      user.xp + exercise.xpReward;

    const updatedLevel =
      Math.floor(updatedXp / 100) + 1;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let updatedStreak = user.streak;

    if (!user.lastStudyDate) {
      updatedStreak = 1;
    } else {
      const lastStudy =
        new Date(user.lastStudyDate);

      lastStudy.setHours(0, 0, 0, 0);

      const diffTime =
        today.getTime() -
        lastStudy.getTime();

      const diffDays =
        Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        updatedStreak += 1;
      }

      if (diffDays > 1) {
        updatedStreak = 1;
      }
    }

    await prisma.user.update({
      where: {
        id: userId
      },
      data: {
        xp: updatedXp,
        level: updatedLevel,
        streak: updatedStreak,
        lastStudyDate: today
      }
    });

    await prisma.exerciseProgress.update({
      where: {
        userId_exerciseId: {
          userId,
          exerciseId: id
        }
      },
      data: {
        completed: true
      }
    });

    return {
      correct: true,
      xpGained: exercise.xpReward,
      totalXp: updatedXp,
      newLevel: updatedLevel,
      streak: updatedStreak,
      message: 'Acertou! 🎉'
    };
  }

}

export default new ExerciseService();