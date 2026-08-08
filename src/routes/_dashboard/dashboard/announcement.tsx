import { createFileRoute } from '@tanstack/react-router'
import { AnnouncementManagerComponent } from '@/components/dashboard/appearance/AnnouncementManagerComponent'

export const Route = createFileRoute('/_dashboard/dashboard/announcement')({
  component: AnnouncementManagerComponent,
})
