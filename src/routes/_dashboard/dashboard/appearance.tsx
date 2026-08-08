import { createFileRoute } from '@tanstack/react-router';
import { MenuManagerComponent } from '@/components/dashboard/appearance/MenuManagerComponent';

export const Route = createFileRoute('/_dashboard/dashboard/appearance')({
  component: MenuManagerComponent,
});
