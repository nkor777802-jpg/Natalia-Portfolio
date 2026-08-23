import { statusLabels, type ProjectStatus } from '@/data/projects'

export function StatusBadge({
  status,
  label,
}: {
  status: ProjectStatus
  label?: string
}) {
  return <span className={`status-badge is-${status}`}>{label ?? statusLabels[status]}</span>
}
