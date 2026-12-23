import { platformStatusLabels, type PlatformStatus } from "@/lib/platforms";

export default function StatusLabel({ status }: { status: PlatformStatus }) {
  return <span className={`status status--${status}`}>{platformStatusLabels[status]}</span>;
}
