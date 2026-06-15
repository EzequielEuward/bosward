import { createFileRoute } from '@tanstack/react-router'
import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material'
import { ChevronDown } from 'lucide-react'

export const Route = createFileRoute('/faq')({
  component: FAQPage,
})

const FAQS = [
  {
    q: '¿Cuáles son los métodos de pago disponibles?',
    a: 'Aceptamos transferencia bancaria, Mercado Pago (tarjetas de crédito, débito y dinero en cuenta).',
  },
  {
    q: '¿Cuánto tarda el envío?',
    a: 'Los envíos se realizan por correo o mensajería privada. El tiempo estimado es de 3 a 7 días hábiles según la localidad.',
  },
  {
    q: '¿Hacen envíos a todo el país?',
    a: 'Sí, hacemos envíos a todo Argentina. Para pedidos superiores a $100 el envío es gratuito.',
  },
  {
    q: '¿Qué diferencia hay entre un perfume original y una réplica premium?',
    a: 'Los originales son fragancias auténticas de las marcas de lujo. Las réplicas premium son elaboradas con las mismas pirámides olfativas y materias primas de alta calidad, ofreciendo una experiencia muy similar a un precio accesible.',
  },
  {
    q: '¿Puedo devolver un producto?',
    a: 'Aceptamos devoluciones dentro de los 7 días corridos desde la recepción, siempre que el producto esté sin uso y en su embalaje original. Consultá nuestra Política de Privacidad para más detalles.',
  },
  {
    q: '¿Cómo sé qué fragancia elegir?',
    a: 'Podés contactarnos por WhatsApp o email y nuestro equipo te asesorará según tus preferencias olfativas, ocasión y presupuesto.',
  },
  {
    q: '¿Los productos tienen garantía?',
    a: 'Todos nuestros productos son verificados antes del envío. Si recibís un artículo dañado o incorrecto, contactanos dentro de las 48 hs de recibido y lo solucionamos.',
  },
]

function FAQPage() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Box sx={{ mb: 6 }}>
          <Typography
            component="span"
            sx={{
              color: 'var(--color-gold)',
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontWeight: 500,
              fontFamily: 'var(--font-sans)',
            }}
          >
            Soporte
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontFamily: 'var(--font-serif)',
              fontSize: { xs: '2rem', md: '2.75rem' },
              fontWeight: 700,
              mt: 1,
              mb: 2,
            }}
          >
            Preguntas Frecuentes
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontFamily: 'var(--font-sans)', fontSize: '0.9375rem' }}>
            Todo lo que necesitás saber antes de realizar tu compra.
          </Typography>
        </Box>

        <Box>
          {FAQS.map((item, i) => (
            <Accordion
              key={i}
              disableGutters
              elevation={0}
              sx={{
                border: 1,
                borderColor: 'divider',
                borderRadius: '0 !important',
                mb: 1,
                '&:before': { display: 'none' },
              }}
            >
              <AccordionSummary
                expandIcon={<ChevronDown size={18} />}
                sx={{
                  px: 3,
                  py: 1.5,
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 600,
                  fontSize: '0.9375rem',
                  '& .MuiAccordionSummary-expandIconWrapper': { color: 'var(--color-gold)' },
                }}
              >
                {item.q}
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  px: 3,
                  pb: 2.5,
                  pt: 0,
                  color: 'text.secondary',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                  lineHeight: 1.75,
                  borderTop: 1,
                  borderColor: 'divider',
                }}
              >
                {item.a}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  )
}
