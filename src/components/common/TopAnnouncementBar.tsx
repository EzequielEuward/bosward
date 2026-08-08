import { useEffect, useState, useMemo } from 'react'
import { Box, Typography, Stack } from '@mui/material'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from '@tanstack/react-router'
import { useSiteAssets } from '@/contexts/SiteAssetsContext'

export interface AnnouncementMessage {
  id: string
  text: string
  highlight?: string
  link?: string
}

export type AnnouncementEffect = 'marquee' | 'fade' | 'slide-up' | 'pulse' | 'static'

export interface AnnouncementBarConfig {
  enabled: boolean
  effect: AnnouncementEffect
  speed: number // in seconds
  bgColor: string
  textColor: string
  highlightColor: string
  messages: AnnouncementMessage[]
}

export const DEFAULT_ANNOUNCEMENT_CONFIG: AnnouncementBarConfig = {
  enabled: true,
  effect: 'marquee',
  speed: 4,
  bgColor: '#000000',
  textColor: '#ffffff',
  highlightColor: '#d4af37',
  messages: [
    {
      id: 'm1',
      text: 'ENVÍO GRATIS EN COMPRAS SUPERIORES A $100',
      highlight: 'ENVÍO GRATIS',
      link: '/catalogo',
    },
    {
      id: 'm2',
      text: 'RÉPLICAS PREMIUM CON LOS MISMOS PERFILES OLFATIVOS',
      highlight: 'RÉPLICAS PREMIUM',
      link: '/catalogo',
    },
  ],
}

interface TopAnnouncementBarProps {
  overrideConfig?: AnnouncementBarConfig
}

export function TopAnnouncementBar({ overrideConfig }: TopAnnouncementBarProps) {
  const { assets } = useSiteAssets()

  const config = useMemo<AnnouncementBarConfig>(() => {
    if (overrideConfig) return overrideConfig

    const raw = assets['announcement_bar_config']?.titleText || (typeof window !== 'undefined' ? localStorage.getItem('announcement_bar_config_local') : null)
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        return { ...DEFAULT_ANNOUNCEMENT_CONFIG, ...parsed }
      } catch (e) {
        console.warn('Invalid announcement_bar_config format:', e)
      }
    }
    return DEFAULT_ANNOUNCEMENT_CONFIG
  }, [assets, overrideConfig])

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (config.effect === 'static' || config.messages.length <= 1) {
      return
    }
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % config.messages.length)
    }, Math.max(2000, config.speed * 1000))

    return () => clearInterval(interval)
  }, [config.effect, config.speed, config.messages.length])

  if (!config.enabled || config.messages.length === 0) {
    return null
  }

  const renderMessageContent = (msg: AnnouncementMessage) => {
    if (!msg.highlight || !msg.text.includes(msg.highlight)) {
      return <span>{msg.text}</span>
    }

    const parts = msg.text.split(msg.highlight)
    return (
      <span>
        {parts[0]}
        <Box component="span" sx={{ color: config.highlightColor || '#d4af37', fontWeight: 800, mx: 0.5 }}>
          {msg.highlight}
        </Box>
        {parts[1]}
      </span>
    )
  }

  const renderItemWithLink = (msg: AnnouncementMessage) => {
    const content = renderMessageContent(msg)
    if (msg.link) {
      return (
        <Link to={msg.link as any} style={{ textDecoration: 'none', color: 'inherit' }}>
          {content}
        </Link>
      )
    }
    return content
  }

  // --- 1. Loop Infinito en Marquesina (Restricción: Un solo anuncio en rotación continua) ---
  if (config.effect === 'marquee') {
    const singleMsg = config.messages[currentIndex] || config.messages[0]
    const repeated = Array.from({ length: 8 }, (_, i) => ({ ...singleMsg, uniqueKey: `rep-${i}` }))

    return (
      <Box
        sx={{
          bgcolor: config.bgColor || '#000000',
          color: config.textColor || '#ffffff',
          py: 0.9,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          position: 'relative',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Box
          sx={{
            display: 'inline-flex',
            width: 'max-content',
            animation: `infiniteMarqueeScroll ${Math.max(8, 25 - config.speed * 2)}s linear infinite`,
            '@keyframes infiniteMarqueeScroll': {
              '0%': { transform: 'translateX(0%)' },
              '100%': { transform: 'translateX(-50%)' },
            },
            '&:hover': {
              animationPlayState: 'paused',
            },
          }}
        >
          {/* Primer bloque de repeticiones de 1 anuncio */}
          <Stack direction="row" alignItems="center" spacing={8} sx={{ pr: 8 }}>
            {repeated.slice(0, 4).map((msg, idx) => (
              <Box key={`m1-${idx}`} sx={{ display: 'inline-flex', alignItems: 'center' }}>
                <Typography component="span" sx={{ fontSize: '0.72rem', fontFamily: 'var(--font-sans)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
                  {renderItemWithLink(msg)}
                </Typography>
              </Box>
            ))}
          </Stack>
          {/* Segundo bloque de repeticiones idéntico para loop continuo 0% -> -50% */}
          <Stack direction="row" alignItems="center" spacing={8} sx={{ pr: 8 }}>
            {repeated.slice(4, 8).map((msg, idx) => (
              <Box key={`m2-${idx}`} sx={{ display: 'inline-flex', alignItems: 'center' }}>
                <Typography component="span" sx={{ fontSize: '0.72rem', fontFamily: 'var(--font-sans)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
                  {renderItemWithLink(msg)}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>
    )
  }

  // --- 2. Estático Fijo ---
  if (config.effect === 'static') {
    return (
      <Box
        sx={{
          bgcolor: config.bgColor || '#000000',
          color: config.textColor || '#ffffff',
          py: 0.9,
          textAlign: 'center',
          px: 2,
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Typography
          sx={{
            fontSize: '0.72rem',
            fontFamily: 'var(--font-sans)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {config.messages.map((msg, idx) => (
            <span key={msg.id || idx}>
              {renderItemWithLink(msg)}
              {idx < config.messages.length - 1 && <span style={{ opacity: 0.4, margin: '0 14px' }}>•</span>}
            </span>
          ))}
        </Typography>
      </Box>
    )
  }

  // --- 3. Transición Fade / Slide Up / Pulse ---
  const currentMessage = config.messages[currentIndex] || config.messages[0]

  return (
    <Box
      sx={{
        bgcolor: config.bgColor || '#000000',
        color: config.textColor || '#ffffff',
        py: 0.9,
        textAlign: 'center',
        px: 2,
        overflow: 'hidden',
        position: 'relative',
        minHeight: 34,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMessage.id || currentIndex}
          initial={
            config.effect === 'slide-up'
              ? { opacity: 0, y: 14 }
              : config.effect === 'pulse'
              ? { opacity: 0.3, scale: 0.97 }
              : { opacity: 0 }
          }
          animate={
            config.effect === 'slide-up'
              ? { opacity: 1, y: 0 }
              : config.effect === 'pulse'
              ? { opacity: 1, scale: 1 }
              : { opacity: 1 }
          }
          exit={
            config.effect === 'slide-up'
              ? { opacity: 0, y: -14 }
              : config.effect === 'pulse'
              ? { opacity: 0.3, scale: 0.97 }
              : { opacity: 0 }
          }
          transition={{ duration: 0.4 }}
        >
          <Typography
            sx={{
              fontSize: '0.72rem',
              fontFamily: 'var(--font-sans)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            {renderItemWithLink(currentMessage)}
          </Typography>
        </motion.div>
      </AnimatePresence>
    </Box>
  )
}
