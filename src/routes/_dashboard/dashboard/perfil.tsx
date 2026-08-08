import { createFileRoute } from '@tanstack/react-router';
import { PerfilPage } from '@/components/user/PerfilPage';

export const Route = createFileRoute('/_dashboard/dashboard/perfil')({
  component: PerfilPage,
});
