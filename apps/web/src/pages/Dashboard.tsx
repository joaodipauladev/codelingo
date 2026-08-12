import { useEffect, useState } from 'react'

interface Exercise {
  id: string
  title: string
  description: string
  xpReward: number
  completed: boolean
}

export default function Dashboard() {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [loading, setLoading] = useState(true)
  const [course, setCourse] = useState<string>('logic')

  useEffect(() => {
    const token = localStorage.getItem('token')

    const url = `http://localhost:3333/exercises${course ? `?course=${course}` : ''}`

    setLoading(true)
    fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        console.log('EXERCISES:', data)
        setExercises(data)
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [course])

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#042c5c',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '1.3rem',
      }}>
        Carregando trilha...
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#042c5c',
      padding: '40px 20px',
      color: 'white',
      fontFamily: 'Inter, sans-serif',
    }}>
      <h1 style={{
        textAlign: 'center',
        marginBottom: 50,
        fontSize: '2rem',
      }}>
        Sua Jornada 🚀
      </h1>

      <div style={{
        maxWidth: 500,
        margin: '0 auto 30px',
        display: 'flex',
        justifyContent: 'center',
        gap: 12,
        alignItems: 'center'
      }}>
        <label style={{ opacity: 0.9 }}>Curso:</label>
        <select value={course} onChange={e => setCourse(e.target.value)} style={{ padding: '8px 12px', borderRadius: 8 }}>
          <option value="logic">Lógica da Programação</option>
          <option value="python">Python</option>
        </select>
      </div>

      <div style={{
        maxWidth: 500,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 25,
        alignItems: 'center',
      }}>
        {exercises.map((exercise, index) => (
          <div
            key={exercise.id}
            onClick={() => alert(exercise.title)}
            style={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: exercise.completed ? '#34c8d8' : '#1f3f68',
              border: exercise.completed
                ? '4px solid #7ff3ff'
                : '4px solid #30598a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: 10,
              cursor: 'pointer',
              fontWeight: 700,
              transition: '0.3s',
              transform: index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)',
              boxShadow: exercise.completed
                ? '0 0 25px rgba(52,200,216,0.5)'
                : 'none',
            }}
          >
            <div>
              <div style={{ fontSize: '0.9rem' }}>{exercise.title}</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                +{exercise.xpReward} XP
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}