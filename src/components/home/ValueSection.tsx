import { motion } from 'framer-motion';
import WaterDropOutlinedIcon from '@mui/icons-material/WaterDropOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import CardMembershipOutlinedIcon from '@mui/icons-material/CardMembershipOutlined';
import {
    Box,
    Container,
    Typography,
    Grid,
    alpha,
    type SvgIconProps,
} from '@mui/material';

interface ValueItem {
    icon: React.ElementType<SvgIconProps>;
    title: string;
    description: string;
}

const values: ValueItem[] = [
    {
        icon: WaterDropOutlinedIcon,
        title: 'Ingredientes Premium',
        description: 'Esencias importadas de las mejores regiones del mundo para cada fragancia.',
    },
    {
        icon: VerifiedUserOutlinedIcon,
        title: 'Garantía de Autenticidad',
        description: 'Originales certificados. Réplicas claramente identificadas y transparentes.',
    },
    {
        icon: LocalShippingOutlinedIcon,
        title: 'Envío Discreto',
        description: 'Packaging elegante y discreto. Envío gratuito en compras superiores a $100.',
    },
    {
        icon: CardMembershipOutlinedIcon,
        title: 'Satisfacción Garantizada',
        description: '30 días para devoluciones sin preguntas si la fragancia no te convence.',
    },
];

const goldColor = '#D4AF37';

export const ValueSection = (): React.JSX.Element => {
    return (
        <Box
            component="section"
            sx={{
                py: { xs: 8, md: 10 },
                borderTop: 1,
                borderColor: 'divider',
                bgcolor: 'background.paper',
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 5 }}>
                    {values.map((value, i) => (
                        <Grid key={value.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2.5 }}>
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            width: 44,
                                            height: 44,
                                            flexShrink: 0,
                                            bgcolor: alpha(goldColor, 0.08),
                                            color: goldColor,
                                            borderRadius: 0.5,
                                        }}
                                    >
                                        <value.icon sx={{ fontSize: 22 }} />
                                    </Box>
                                    <Box>
                                        <Typography
                                            variant="subtitle1"
                                            sx={{
                                                fontWeight: 600,
                                                fontFamily: 'var(--font-sans)',
                                                fontSize: '0.9375rem',
                                                color: 'text.primary',
                                                mb: 0.75,
                                            }}
                                        >
                                            {value.title}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                color: 'text.secondary',
                                                lineHeight: 1.65,
                                                fontSize: '0.875rem',
                                            }}
                                        >
                                            {value.description}
                                        </Typography>
                                    </Box>
                                </Box>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};
