import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Box, Container, Typography, LinearProgress, Button, Stack, alpha } from '@mui/material'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import type { Product } from '@/data/products'
import { usePerfumes } from '@/hooks/usePerfumes'
import { perfumeToProduct } from '@/lib/perfumeToProduct'

export const Route = createFileRoute('/quiz')({
  component: QuizPage,
})

// ─── Quiz data ────────────────────────────────────────────────────────────────

type Answer = {
  label: string
  emoji: string
  weights: {
    families?: string[]
    category?: ('hombre' | 'mujer' | 'unisex')[]
    type?: ('original' | 'replica')[]
    intensity?: number // 1=suave, 2=media, 3=intensa
  }
}

type Question = {
  id: string
  text: string
  subtext: string
  answers: Answer[]
}

const QUESTIONS: Question[] = [
  {
    id: 'who',
    text: '¿Para quién es el perfume?',
    subtext: 'Esto nos ayuda a orientar la búsqueda desde el primer paso.',
    answers: [
      { label: 'Para mí — soy hombre', emoji: '👔', weights: { category: ['hombre', 'unisex'] } },
      { label: 'Para mí — soy mujer', emoji: '👗', weights: { category: ['mujer', 'unisex'] } },
      { label: 'Para regalo (unisex)', emoji: '🎁', weights: { category: ['unisex'] } },
    ],
  },
  {
    id: 'moment',
    text: '¿En qué momento lo usarías?',
    subtext: 'Cada fragancia tiene su hora ideal.',
    answers: [
      { label: 'Trabajo o estudio', emoji: '💼', weights: { families: ['Fresco', 'Cítrico', 'Floral'] } },
      { label: 'Salida nocturna', emoji: '🌙', weights: { families: ['Oriental', 'Especiado', 'Amaderado'] } },
      { label: 'Día a día', emoji: '☀️', weights: { families: ['Fresco', 'Floral', 'Cítrico'] } },
      { label: 'Ocasión especial', emoji: '✨', weights: { families: ['Amaderado', 'Oriental', 'Especiado'] } },
    ],
  },
  {
    id: 'sensation',
    text: '¿Qué sensación buscás?',
    subtext: 'Un perfume habla antes de que digas una palabra.',
    answers: [
      { label: 'Fresco y limpio', emoji: '🌊', weights: { families: ['Fresco', 'Cítrico'], intensity: 1 } },
      { label: 'Floral y romántico', emoji: '🌸', weights: { families: ['Floral'], intensity: 1 } },
      { label: 'Cálido y sensual', emoji: '🔥', weights: { families: ['Oriental', 'Amaderado'], intensity: 3 } },
      { label: 'Misterioso y sofisticado', emoji: '🖤', weights: { families: ['Especiado', 'Oriental'], intensity: 3 } },
      { label: 'Energizante y vibrante', emoji: '⚡', weights: { families: ['Cítrico', 'Fresco'], intensity: 2 } },
    ],
  },
  {
    id: 'season',
    text: '¿En qué época del año lo usarías más?',
    subtext: 'Las notas se comportan diferente con el calor y el frío.',
    answers: [
      { label: 'Primavera / Verano', emoji: '🌿', weights: { families: ['Fresco', 'Cítrico', 'Floral'], intensity: 1 } },
      { label: 'Otoño / Invierno', emoji: '🍂', weights: { families: ['Amaderado', 'Oriental', 'Especiado'], intensity: 3 } },
      { label: 'Todo el año', emoji: '🌍', weights: { families: ['Amaderado', 'Floral'] } },
    ],
  },
  {
    id: 'budget',
    text: '¿Qué opción preferís?',
    subtext: 'Tenemos lo mejor en ambos mundos.',
    answers: [
      { label: 'Original auténtico', emoji: '💎', weights: { type: ['original'] } },
      { label: 'Réplica premium (mismo perfil, mejor precio)', emoji: '⭐', weights: { type: ['replica'] } },
      { label: 'Me da igual', emoji: '🤷', weights: {} },
    ],
  },
]

// ─── Scoring algorithm ────────────────────────────────────────────────────────

function scoreProducts(selected: Answer[], pool: Product[]): Product {
  const familyScore: Record<string, number> = {}
  const categoryScore: Record<string, number> = {}
  const typeScore: Record<string, number> = {}
  let targetIntensity = 2

  for (const ans of selected) {
    if (ans.weights.families) {
      for (const f of ans.weights.families) {
        familyScore[f] = (familyScore[f] ?? 0) + 2
      }
    }
    if (ans.weights.category) {
      for (const c of ans.weights.category) {
        categoryScore[c] = (categoryScore[c] ?? 0) + 3
      }
    }
    if (ans.weights.type) {
      for (const t of ans.weights.type) {
        typeScore[t] = (typeScore[t] ?? 0) + 2
      }
    }
    if (ans.weights.intensity !== undefined) {
      targetIntensity = ans.weights.intensity
    }
  }

  // Intensity → concentration preference
  const intensityConc: Record<number, string[]> = {
    1: ['Eau de Toilette', 'Eau de Cologne'],
    2: ['Eau de Parfum', 'Eau de Toilette'],
    3: ['Eau de Parfum', 'Parfum', 'Extrait'],
  }
  const preferredConc = intensityConc[targetIntensity]

  let best: Product = pool[0]
  let bestScore = -Infinity

  for (const p of pool) {
    let score = 0
    score += familyScore[p.family] ?? 0
    score += categoryScore[p.category] ?? 0
    score += typeScore[p.type] ?? 0
    if (preferredConc.some((c) => p.concentration.includes(c))) score += 1
    // Slight boost for bestsellers
    if (p.bestseller) score += 0.5
    if (score > bestScore) {
      bestScore = score
      best = p
    }
  }

  return best
}

// ─── Component ────────────────────────────────────────────────────────────────

const MotionBox = motion(Box)

export default function QuizPage() {
  const navigate = useNavigate()
  const { data: perfumes } = usePerfumes()
  const pool = useMemo(() => (perfumes ?? []).map(perfumeToProduct), [perfumes])
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<Answer[]>([])
  const [result, setResult] = useState<Product | null>(null)
  const [direction, setDirection] = useState(1)

  const question = QUESTIONS[step]
  const progress = ((step) / QUESTIONS.length) * 100

  function handleSelect(answer: Answer) {
    const next = [...selected, answer]
    if (step < QUESTIONS.length - 1) {
      setDirection(1)
      setSelected(next)
      setStep((s) => s + 1)
    } else if (pool.length > 0) {
      setResult(scoreProducts(next, pool))
    } else {
      navigate({ to: '/catalogo' })
    }
  }

  function handleBack() {
    if (step === 0) return
    setDirection(-1)
    setSelected((s) => s.slice(0, -1))
    setStep((s) => s - 1)
  }

  function handleRestart() {
    setStep(0)
    setSelected([])
    setResult(null)
    setDirection(1)
  }

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -40 : 40 }),
  }

  // ── Result screen ──
  if (result) {
    return (
      <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: { xs: 6, md: 10 } }}>
        <Container maxWidth="sm">
          <MotionBox
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            sx={{ textAlign: 'center' }}
          >
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: 'rgba(212,175,55,0.1)',
                border: '1px solid rgba(212,175,55,0.3)',
                px: 2,
                py: 0.75,
                mb: 3,
              }}
            >
              <Sparkles size={14} color="var(--color-gold)" />
              <Typography sx={{ color: 'var(--color-gold)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'var(--font-sans)', fontWeight: 600 }}>
                Tu fragancia ideal
              </Typography>
            </Box>

            <Box
              component="img"
              src={result.image}
              alt={result.name}
              sx={{
                width: 220,
                height: 220,
                objectFit: 'cover',
                display: 'block',
                mx: 'auto',
                mb: 4,
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              }}
            />

            <Typography
              variant="h4"
              sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700, mb: 0.5 }}
            >
              {result.name}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontFamily: 'var(--font-sans)', fontSize: '0.875rem', mb: 0.5 }}>
              {result.brand} · {result.family} · {result.concentration}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', lineHeight: 1.75, mt: 2, mb: 4 }}>
              {result.description}
            </Typography>

            {/* Notes */}
            <Stack direction="row" justifyContent="center" spacing={3} sx={{ mb: 5 }}>
              {[
                { label: 'Salida', notes: result.notes.top.slice(0, 2) },
                { label: 'Corazón', notes: result.notes.heart.slice(0, 2) },
                { label: 'Fondo', notes: result.notes.base.slice(0, 2) },
              ].map(({ label, notes }) => (
                <Box key={label} sx={{ textAlign: 'center' }}>
                  <Typography sx={{ fontSize: '0.6875rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold)', fontFamily: 'var(--font-sans)', fontWeight: 600, mb: 0.5 }}>
                    {label}
                  </Typography>
                  {notes.map((n) => (
                    <Typography key={n} sx={{ fontSize: '0.8125rem', color: 'text.secondary', fontFamily: 'var(--font-sans)' }}>
                      {n}
                    </Typography>
                  ))}
                </Box>
              ))}
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
              <Button
                variant="contained"
                endIcon={<ArrowRight size={16} />}
                onClick={() => navigate({ to: '/catalogo', search: { q: result.name } })}
                sx={{
                  bgcolor: '#0a0a0a',
                  color: 'white',
                  borderRadius: 0,
                  px: 4,
                  py: 1.5,
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '0.9375rem',
                  '&:hover': { bgcolor: 'var(--color-gold)', color: '#000' },
                }}
              >
                Ver este perfume
              </Button>
              <Button
                variant="outlined"
                onClick={handleRestart}
                sx={{
                  borderRadius: 0,
                  px: 4,
                  py: 1.5,
                  fontFamily: 'var(--font-sans)',
                  textTransform: 'none',
                  borderColor: 'divider',
                  color: 'text.primary',
                  '&:hover': { borderColor: 'text.primary', bgcolor: 'transparent' },
                }}
              >
                Reintentar quiz
              </Button>
            </Stack>
          </MotionBox>
        </Container>
      </Box>
    )
  }

  // ── Question screen ──
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Progress bar */}
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 3,
          bgcolor: 'divider',
          '& .MuiLinearProgress-bar': { bgcolor: 'var(--color-gold)', transition: 'transform 0.4s ease' },
        }}
      />

      <Container maxWidth="sm" sx={{ flex: 1, display: 'flex', flexDirection: 'column', py: { xs: 5, md: 8 } }}>
        {/* Step indicator */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 6 }}>
          <Button
            startIcon={<ArrowLeft size={16} />}
            onClick={handleBack}
            disabled={step === 0}
            sx={{
              color: 'text.secondary',
              textTransform: 'none',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8125rem',
              '&:hover': { color: 'text.primary', bgcolor: 'transparent' },
              '&.Mui-disabled': { opacity: 0 },
            }}
          >
            Anterior
          </Button>
          <Typography sx={{ fontSize: '0.75rem', color: 'text.disabled', fontFamily: 'var(--font-sans)', letterSpacing: '0.1em' }}>
            {step + 1} / {QUESTIONS.length}
          </Typography>
        </Box>

        {/* Question */}
        <AnimatePresence mode="wait" custom={direction}>
          <MotionBox
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            sx={{ flex: 1 }}
          >
            <Box sx={{ mb: 5 }}>
              <Typography
                variant="h4"
                sx={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 700,
                  fontSize: { xs: '1.625rem', md: '2rem' },
                  mb: 1,
                }}
              >
                {question.text}
              </Typography>
              <Typography sx={{ color: 'text.secondary', fontFamily: 'var(--font-sans)', fontSize: '0.9375rem' }}>
                {question.subtext}
              </Typography>
            </Box>

            <Stack spacing={1.5}>
              {question.answers.map((answer) => (
                <Box
                  key={answer.label}
                  component="button"
                  onClick={() => handleSelect(answer)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    width: '100%',
                    p: 2.5,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s',
                    borderRadius: 0,
                    '&:hover': {
                      borderColor: 'var(--color-gold)',
                      bgcolor: alpha('#D4AF37', 0.04),
                      '& .answer-label': { color: 'var(--color-gold)' },
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '1.375rem', lineHeight: 1, flexShrink: 0 }}>
                    {answer.emoji}
                  </Typography>
                  <Typography
                    className="answer-label"
                    sx={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9375rem',
                      fontWeight: 500,
                      color: 'text.primary',
                      transition: 'color 0.15s',
                    }}
                  >
                    {answer.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </MotionBox>
        </AnimatePresence>
      </Container>
    </Box>
  )
}
