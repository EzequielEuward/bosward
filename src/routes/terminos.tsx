import { createFileRoute } from '@tanstack/react-router'
import { Box, Container, Typography } from '@mui/material'

export const Route = createFileRoute('/terminos')({
  component: TermsPage,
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

function TermsPage() {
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
            Términos y Condiciones
          </Typography>
          <Typography sx={{ color: 'text.secondary', fontFamily: 'var(--font-sans)', fontSize: '0.875rem' }}>
            Última actualización: abril 2026
          </Typography>
        </Box>

        <Section title="1. Aceptación de los términos">
          Al acceder y utilizar el sitio web de BOSWARD Perfumes, aceptás cumplir con estos Términos y Condiciones. Si no estás de acuerdo con alguna de las condiciones aquí establecidas, te pedimos que no utilices nuestro sitio.
        </Section>

        <Section title="2. Productos y precios">
          Todos los precios publicados están expresados en pesos argentinos (ARS) e incluyen IVA cuando corresponda. BOSWARD Perfumes se reserva el derecho de modificar precios sin previo aviso. Los cambios no afectarán pedidos ya confirmados.
        </Section>

        <Section title="3. Proceso de compra">
          Al realizar un pedido, recibirás una confirmación por email. La compra se concreta una vez verificado el pago. BOSWARD Perfumes se reserva el derecho de cancelar pedidos en caso de error de precio, falta de stock o información de pago inválida.
        </Section>

        <Section title="4. Envíos">
          Los envíos se realizan a todo el territorio argentino. Los plazos de entrega son estimativos y pueden variar según la localidad y la empresa de mensajería. BOSWARD Perfumes no se responsabiliza por demoras atribuibles al servicio de correo.
        </Section>

        <Section title="5. Devoluciones y reembolsos">
          Aceptamos devoluciones dentro de los 7 días corridos desde la recepción, siempre que el producto esté sin abrir y en su embalaje original. Los gastos de envío por devolución corren por cuenta del comprador, salvo que el producto sea defectuoso o incorrecto.
        </Section>

        <Section title="6. Propiedad intelectual">
          Todos los contenidos del sitio (textos, imágenes, logotipos) son propiedad de BOSWARD Perfumes o de sus respectivos titulares. Está prohibida su reproducción total o parcial sin autorización expresa.
        </Section>

        <Section title="7. Limitación de responsabilidad">
          BOSWARD Perfumes no será responsable por daños indirectos, incidentales o consecuentes derivados del uso del sitio o de los productos adquiridos, salvo lo establecido por la legislación argentina de defensa del consumidor.
        </Section>

        <Section title="8. Ley aplicable">
          Estos términos se rigen por las leyes de la República Argentina. Cualquier controversia será sometida a los tribunales competentes de la provincia de Córdoba.
        </Section>

        <Section title="9. Contacto">
          Para cualquier consulta sobre estos términos, escribinos a boswardoficial@gmail.com.
        </Section>
      </Container>
    </Box>
  )
}
