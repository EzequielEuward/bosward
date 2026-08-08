import React from 'react';
import {
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Stack,
  Divider,
  TextField,
} from '@mui/material';
import { ChevronDown, RotateCcw } from 'lucide-react';
import type { AvailableFilterGroup } from '@/api/store-filters.api';

export interface ActiveFiltersState {
  [key: string]: any;
}

interface DynamicFilterSidebarProps {
  availableFilters: AvailableFilterGroup[];
  selectedFilters: ActiveFiltersState;
  onFilterChange: (key: string, value: any) => void;
  onClearFilters: () => void;
}

export function DynamicFilterSidebar({
  availableFilters,
  selectedFilters,
  onFilterChange,
  onClearFilters,
}: DynamicFilterSidebarProps) {
  const activeCount = Object.keys(selectedFilters).filter((k) => {
    const val = selectedFilters[k];
    if (Array.isArray(val)) return val.length > 0;
    if (typeof val === 'object' && val !== null) return val.min !== undefined || val.max !== undefined;
    return Boolean(val);
  }).length;

  if (!availableFilters || availableFilters.length === 0) {
    return null;
  }

  return (
    <Box
      sx={{
        bgcolor: '#ffffff',
        border: '1px solid #e4e4e7',
        p: 2.5,
        width: '100%',
      }}
    >
      {/* Header & Clear Button */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="subtitle1" fontWeight={800} sx={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Filtros {activeCount > 0 && `(${activeCount})`}
        </Typography>
        {activeCount > 0 && (
          <Button
            size="small"
            onClick={onClearFilters}
            startIcon={<RotateCcw size={12} />}
            sx={{
              color: '#ef4444',
              fontWeight: 700,
              fontSize: '11px',
              textTransform: 'none',
              p: 0,
              minWidth: 'auto',
              '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
            }}
          >
            Limpiar
          </Button>
        )}
      </Stack>

      <Divider sx={{ mb: 2 }} />

      {/* Accordion List for each dynamic filter */}
      <Stack spacing={1}>
        {availableFilters.map((group) => {
          // If list format and no options exist, don't show empty filter!
          if (group.type === 'list' && (!group.options || group.options.length === 0)) {
            return null;
          }

          const currentValues: string[] = Array.isArray(selectedFilters[group.key])
            ? selectedFilters[group.key]
            : [];

          return (
            <Accordion
              key={group.key}
              defaultExpanded
              disableGutters
              elevation={0}
              sx={{
                '&:before': { display: 'none' },
                borderBottom: '1px solid #f4f4f5',
                bgcolor: 'transparent',
              }}
            >
              <AccordionSummary
                expandIcon={<ChevronDown size={16} />}
                sx={{ px: 0, py: 0.5, minHeight: 40, '& .MuiAccordionSummary-content': { my: 0 } }}
              >
                <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#09090b' }}>
                  {group.label}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 0, pt: 1, pb: 2 }}>
                {group.type === 'list' && group.options && (
                  <FormGroup>
                    {group.options.map((opt, idx) => {
                      const optVal = opt.slug || opt.value || opt.name || opt.label || '';
                      const isChecked = currentValues.includes(optVal);

                      const handleCheckboxToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
                        let next: string[];
                        if (e.target.checked) {
                          next = [...currentValues, optVal];
                        } else {
                          next = currentValues.filter((v) => v !== optVal);
                        }
                        onFilterChange(group.key, next);
                      };

                      return (
                        <FormControlLabel
                          key={idx}
                          control={
                            <Checkbox
                              checked={isChecked}
                              onChange={handleCheckboxToggle}
                              size="small"
                              sx={{
                                color: '#a1a1aa',
                                '&.Mui-checked': { color: '#000000' },
                                p: 0.5,
                              }}
                            />
                          }
                          label={
                            <Typography variant="body2" sx={{ fontSize: '0.85rem', color: '#27272a' }}>
                              {opt.label || opt.name || opt.value} ({opt.count})
                            </Typography>
                          }
                          sx={{ mb: 0.5, mx: 0 }}
                        />
                      );
                    })}
                  </FormGroup>
                )}

                {group.type === 'range' && (
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                    <TextField
                      size="small"
                      type="number"
                      label="Mín $"
                      value={selectedFilters.minPrice ?? ''}
                      onChange={(e) =>
                        onFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)
                      }
                      InputProps={{ sx: { borderRadius: 0, fontSize: '0.85rem' } }}
                    />
                    <Typography variant="caption" color="text.secondary">-</Typography>
                    <TextField
                      size="small"
                      type="number"
                      label="Máx $"
                      value={selectedFilters.maxPrice ?? ''}
                      onChange={(e) =>
                        onFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)
                      }
                      InputProps={{ sx: { borderRadius: 0, fontSize: '0.85rem' } }}
                    />
                  </Stack>
                )}
              </AccordionDetails>
            </Accordion>
          );
        })}
      </Stack>
    </Box>
  );
}
