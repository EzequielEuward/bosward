import { createFileRoute } from '@tanstack/react-router'
import { Box, Container, Typography } from '@mui/material'

export const Route = createFileRoute('/privacidad')({
  component: PrivacyPage,
})

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="h6"
        sx={{ fontFamily: 'var(--font-serif)', fontWeight: 700, mb: 1.5, fontSize: '1.125rem' }}
      >
        {title}
      </Typography>
      <Typography
        sx={{ color: 'text.secondary', fontFamily: 'var(--font-sans)', fontSize: '0.9375rem', lineHeight: 1.8 }}
      >
        {children}
      </Typography>
    </Box>
  )
}

function PrivacyPage() {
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
            Legal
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
            Política de Privacidad
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }}>
            Última actualización: abril 2026
          </Typography>
        </Box>

        <Section title="1. Información que recopilamos">
          Al realizar una compra o registrarte en BOSWARD Perfumes, podemos recopilar datos personales como nombre, dirección de correo electrónico, dirección de envío y datos de contacto. Esta información es necesaria para procesar tus pedidos y brindarte soporte.
        </Section>

        <Section title="2. Uso de la información">
          Utilizamos tus datos exclusivamente para procesar pedidos, gestionar envíos, enviarte confirmaciones de compra y responder consultas. No vendemos ni cedemos tu información personal a terceros salvo que sea necesario para completar la entrega (ej. empresa de mensajería).
        </Section>

        <Section title="3. Seguridad">
          Implementamos medidas razonables para proteger tu información personal. Sin embargo, ningún método de transmisión por Internet es 100% seguro, por lo que no podemos garantizar seguridad absoluta.
        </Section>

        <Section title="4. Cookies">
          Nuestro sitio puede utilizar cookies para mejorar la experiencia de navegación. Podés configurar tu navegador para rechazarlas, aunque esto podría afectar algunas funcionalidades.
        </Section>

        <Section title="5. Devoluciones">
          Aceptamos devoluciones dentro de los 7 días corridos desde la recepción del producto, siempre que esté sin uso y en su embalaje original. Para iniciar una devolución contactanos a boswardoficial@gmail.com indicando el número de pedido y el motivo.
        </Section>

        <Section title="6. Tus derechos">
          Tenés derecho a acceder, rectificar o eliminar tus datos personales en cualquier momento. Para ejercer estos derechos, contactanos a boswardoficial@gmail.com.
        </Section>

        <Section title="7. Cambios en esta política">
          Podemos actualizar esta Política de Privacidad ocasionalmente. Cualquier cambio será publicado en esta página con la fecha de actualización correspondiente.
        </Section>

        <Section title="8. Contacto">
          Si tenés preguntas sobre esta política, escribinos a boswardoficial@gmail.com.
        </Section>
      </Container>
    </Box>
  )
}
