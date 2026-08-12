import logo from './assets/logo.png'
import { useState, useEffect, useRef, useCallback } from 'react'
import { api } from './services/api'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  color: string
}

function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  const particles = useRef<Particle[]>([])
  const raf = useRef<number>(0)
  const mouse = useRef({ x: -9999, y: -9999 })

  const COLORS = ['#34c8d8', '#1a9fb5', '#5dd8e8', '#0a7a8f', '#a0edf6']

  const resize = useCallback(() => {
    const c = ref.current
    if (!c) return
    c.width = window.innerWidth
    c.height = window.innerHeight
  }, [])

  useEffect(() => {
    const c = ref.current
    if (!c) return

    const ctx = c.getContext('2d')!
    resize()

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)

    particles.current = Array.from({ length: 110 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2.2 + 0.4,
      alpha: Math.random() * 0.55 + 0.1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }))

    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height)

      particles.current.forEach((p) => {
        const dx = mouse.current.x - p.x
        const dy = mouse.current.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy) || 1

        if (dist < 130) {
          p.vx -= (dx / dist) * 0.025
          p.vy -= (dy / dist) * 0.025
        }

        p.vx *= 0.99
        p.vy *= 0.99

        p.x = (p.x + p.vx + c.width) % c.width
        p.y = (p.y + p.vy + c.height) % c.height

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()
      })

      ctx.globalAlpha = 1
      raf.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(raf.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [resize])

  return (
    <canvas
      ref={ref}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
      }}
    />
  )
}

export default function App() {
  const [isRegister, setIsRegister] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(t)
  }, [])

  const handleAuth = async () => {
    try {
      setLoading(true)
      setError('')
      setSuccess('')

      if (isRegister) {
        await api.post('/auth/register', {
          name,
          email,
          password,
        })

        setSuccess('Conta criada com sucesso 🎉 Faça login.')
        setIsRegister(false)
        setName('')
        setPassword('')
        return
      }

      const response = await api.post('/auth/login', {
        email,
        password,
      })

      localStorage.setItem('token', response.data.token)

      window.location.href = '/dashboard'
    } catch (err: any) {
      setError(
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        'Não foi possível continuar'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(ellipse at 25% 40%, #053060 0%, #021424 55%, #010c18 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '1.5rem',
        boxSizing: 'border-box',
      }}
    >
      <ParticleCanvas />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: 448,
          opacity: mounted ? 1 : 0,
          transform: mounted
            ? 'translateY(0) scale(1)'
            : 'translateY(28px) scale(0.96)',
          transition: 'all .75s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div
          style={{
            borderRadius: 28,
            background:
              'linear-gradient(165deg, rgba(7,24,50,0.98), rgba(3,13,30,0.99))',
            border: '1px solid rgba(52,200,216,0.2)',
            padding: '2.5rem',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <img
              src={logo}
              alt="CodeLingo"
              style={{
                width: 90,
                display: 'block',
                margin: '0 auto 1rem',
              }}
            />

            <h1
              style={{
                color: '#fff',
                fontSize: 28,
                margin: 0,
              }}
            >
              {isRegister ? 'Criar conta' : 'Entrar'}
            </h1>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {isRegister && (
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                style={inputStyle}
              />
            )}

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu e-mail"
              style={inputStyle}
            />

            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sua senha"
              style={inputStyle}
            />

            <button
              onClick={() => setShowPass(!showPass)}
              style={linkBtn}
            >
              {showPass ? 'Ocultar senha' : 'Mostrar senha'}
            </button>

            {error && (
              <p style={{ color: '#ff9b9b', fontSize: 13, margin: 0 }}>
                {error}
              </p>
            )}

            {success && (
              <p style={{ color: '#7cffb2', fontSize: 13, margin: 0 }}>
                {success}
              </p>
            )}

            <button
              onClick={handleAuth}
              disabled={loading}
              style={primaryBtn}
            >
              {loading
                ? 'Processando...'
                : isRegister
                  ? 'Criar conta'
                  : 'Entrar'}
            </button>

            <button
              onClick={() => {
                setIsRegister(!isRegister)
                setError('')
                setSuccess('')
              }}
              style={secondaryBtn}
            >
              {isRegister ? 'Já tenho conta' : 'Criar conta grátis'}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

const inputStyle: React.CSSProperties = {
  padding: 16,
  borderRadius: 14,
  border: '1px solid rgba(52,200,216,0.2)',
  background: '#071628',
  color: '#fff',
  fontSize: 14,
  outline: 'none',
}

const linkBtn: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#34c8d8',
  cursor: 'pointer',
  textAlign: 'right',
}

const primaryBtn: React.CSSProperties = {
  padding: 15,
  borderRadius: 14,
  border: 'none',
  background: 'linear-gradient(135deg,#34c8d8,#0d9fb5)',
  color: '#fff',
  fontWeight: 700,
  fontSize: 15,
  cursor: 'pointer',
}

const secondaryBtn: React.CSSProperties = {
  padding: 14,
  borderRadius: 14,
  border: '1px solid rgba(52,200,216,0.3)',
  background: 'transparent',
  color: '#34c8d8',
  cursor: 'pointer',
}