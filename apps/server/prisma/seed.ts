import prisma from '../src/database/prisma'

async function main() {
  await prisma.exerciseProgress.deleteMany()
  await prisma.exercise.deleteMany()

  await prisma.exercise.createMany({
    data: [
      { title: 'Variável', description: 'O que é uma variável?', xpReward: 10, course: 'logic' },
      { title: 'Condicional', description: 'O que é if?', xpReward: 15, course: 'logic' },
      { title: 'Loop', description: 'Para que serve loop?', xpReward: 20, course: 'logic' },

      { title: 'print()', description: 'Como imprimir em Python?', xpReward: 10, course: 'python' },
      { title: 'input()', description: 'Como receber entrada?', xpReward: 15, course: 'python' },
      { title: 'def', description: 'Como criar função?', xpReward: 20, course: 'python' },
    ],
  })

  console.log('Seed concluído')
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect()
  })