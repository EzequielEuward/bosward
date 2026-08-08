import { Breadcrumbs, Typography, Box } from '@mui/material';
import { Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ListingBreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function ListingBreadcrumbs({ items }: ListingBreadcrumbsProps) {
  return (
    <Box sx={{ mb: 3 }}>
      <Breadcrumbs
        separator={<ChevronRight size={14} style={{ color: '#a1a1aa' }} />}
        sx={{ fontSize: '0.8rem' }}
      >
        <Link to="/" style={{ textDecoration: 'none', color: '#71717a' }}>
          Inicio
        </Link>
        <Link to="/catalogo" style={{ textDecoration: 'none', color: '#71717a' }}>
          Catálogo
        </Link>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          if (isLast || !item.href) {
            return (
              <Typography key={idx} color="text.primary" fontWeight={700} fontSize="0.8rem">
                {item.label}
              </Typography>
            );
          }
          return (
            <Link key={idx} to={item.href as any} style={{ textDecoration: 'none', color: '#71717a' }}>
              {item.label}
            </Link>
          );
        })}
      </Breadcrumbs>
    </Box>
  );
}
