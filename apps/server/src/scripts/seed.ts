import prisma from '../database/prisma';

async function main() {
  await prisma.exercise.createMany({
    data: [
      {
        title: 'Variável em programação',
        description: 'O que é uma variável?',
        answer: 'armazenar dados',
        xpReward: 10
      },
      {
        title: 'If em Python',
        description: 'Para que serve o if?',
        answer: 'condição',
        xpReward: 15
      },
      {
        title: 'Loop',
        description: 'Para que serve um loop?',
        answer: 'repetição',
        xpReward: 20
      }
    ]
  });

  console.log('Exercícios criados!');
}

main();