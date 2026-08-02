import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type StatusType =
  | "diterima"
  | "selesai"
  | "disetujui"
  | "menunggu"
  | "mendekati-tenggat"
  | "ditolak"
  | "revisi"
  | "terlambat"
  | "aktif"
  | "nonaktif"
  | "menunggu-review"
  | "belum-mengajukan";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusStyles: Record<StatusType, { label: string; className: string }> = {
  diterima: {
    label: "Diterima",
    className: "bg-success-light text-success border-success/20",
  },
  selesai: {
    label: "Selesai",
    className: "bg-success-light text-success border-success/20",
  },
  disetujui: {
    label: "Disetujui",
    className: "bg-success-light text-success border-success/20",
  },
  aktif: {
    label: "Aktif",
    className: "bg-gold-light text-gold border-gold/20",
  },
  menunggu: {
    label: "Menunggu",
    className: "bg-warning-light text-warning border-warning/20",
  },
  "mendekati-tenggat": {
    label: "Mendekati Tenggat",
    className: "bg-warning-light text-warning border-warning/20",
  },
  "menunggu-review": {
    label: "Menunggu Review",
    className: "bg-warning-light text-warning border-warning/20",
  },
  ditolak: {
    label: "Ditolak",
    className: "bg-danger-light text-danger border-danger/20",
  },
  revisi: {
    label: "Revisi",
    className: "bg-danger-light text-danger border-danger/20",
  },
  terlambat: {
    label: "Terlambat",
    className: "bg-danger-light text-danger border-danger/20",
  },
  nonaktif: {
    label: "Nonaktif",
    className: "bg-gray-100 text-gray-500 border-gray-200",
  },
  "belum-mengajukan": {
    label: "Belum Mengajukan",
    className: "bg-gray-100 text-gray-500 border-gray-200",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusStyles[status];

  return (
    <Badge
      variant="outline"
      className={cn(
        "font-medium text-xs border px-2.5 py-0.5 rounded-full",
        config.className,
        className
      )}
    >
      {config.label}
    </Badge>
  );
}
