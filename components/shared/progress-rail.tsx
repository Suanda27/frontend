"use client";

import { cn } from "@/lib/utils";
import type { BabStatus } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { Check, Pencil, Clock, CircleDot, Loader } from "lucide-react";

export interface ProgressStep {
  name: string;
  status: BabStatus;
  deadline?: string;
  submittedAt?: string;
  comment?: string;
}

interface ProgressRailProps {
  steps: ProgressStep[];
  variant?: "horizontal" | "vertical";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const statusConfig: Record<
  BabStatus,
  { color: string; bgColor: string; icon: React.ElementType; label: string }
> = {
  completed: {
    color: "bg-success",
    bgColor: "bg-success-light",
    icon: Check,
    label: "Selesai",
  },
  active: {
    color: "bg-gold",
    bgColor: "bg-gold-light",
    icon: CircleDot,
    label: "Aktif",
  },
  revision: {
    color: "bg-danger",
    bgColor: "bg-danger-light",
    icon: Pencil,
    label: "Revisi",
  },
  "waiting-review": {
    color: "bg-warning",
    bgColor: "bg-warning-light",
    icon: Loader,
    label: "Menunggu Review",
  },
  pending: {
    color: "bg-gray-300",
    bgColor: "bg-gray-100",
    icon: Clock,
    label: "Belum Dimulai",
  },
};

const sizeMap = {
  sm: { dot: "w-6 h-6", icon: 12, text: "text-xs", gap: "gap-1" },
  md: { dot: "w-8 h-8", icon: 14, text: "text-xs", gap: "gap-1.5" },
  lg: { dot: "w-10 h-10", icon: 18, text: "text-sm", gap: "gap-2" },
};

export function ProgressRail({
  steps,
  variant = "horizontal",
  size = "md",
  className,
}: ProgressRailProps) {
  const s = sizeMap[size];

  if (variant === "vertical") {
    return (
      <div className={cn("flex flex-col", className)}>
        {steps.map((step, i) => {
          const config = statusConfig[step.status];
          const Icon = config.icon;
          const isLast = i === steps.length - 1;

          return (
            <div key={step.name} className="flex items-stretch">
              {/* Dot + connector line */}
              <div className="flex flex-col items-center mr-4">
                <motion.div
                  className={cn(
                    s.dot,
                    "rounded-full flex items-center justify-center shrink-0 ring-4 ring-white",
                    config.color
                  )}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.3,
                    delay: i * 0.08,
                    ease: "easeOut",
                  }}
                >
                  <Icon size={s.icon} className="text-white" strokeWidth={2.5} />
                </motion.div>
                {!isLast && (
                  <div
                    className={cn(
                      "w-0.5 flex-1 min-h-8",
                      step.status === "completed" || step.status === "active"
                        ? "bg-success/30"
                        : "bg-gray-200"
                    )}
                  />
                )}
              </div>

              {/* Content */}
              <div className={cn("pb-6", isLast && "pb-0")}>
                <p className={cn("font-semibold text-ink", s.text === "text-xs" ? "text-sm" : "text-base")}>
                  {step.name}
                </p>
                <p className={cn("text-muted-text mt-0.5", s.text)}>
                  {config.label}
                </p>
                {step.deadline && (
                  <p className={cn("text-muted-text font-data mt-0.5", s.text)}>
                    Tenggat: {step.deadline}
                  </p>
                )}
                {step.comment && (
                  <p className={cn("text-muted-text mt-1 italic", s.text)}>
                    &ldquo;{step.comment}&rdquo;
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Horizontal variant
  return (
    <div className={cn("flex items-start w-full", className)}>
      {steps.map((step, i) => {
        const config = statusConfig[step.status];
        const Icon = config.icon;
        const isLast = i === steps.length - 1;

        return (
          <div
            key={step.name}
            className={cn("flex items-start flex-1", !isLast && "flex-1")}
          >
            <div className={cn("flex flex-col items-center", s.gap)}>
              {/* Dot row: dot + connector */}
              <div className="flex items-center w-full">
                {/* Left connector */}
                {i > 0 && (
                  <div
                    className={cn(
                      "h-0.5 flex-1",
                      steps[i - 1].status === "completed"
                        ? "bg-success/40"
                        : "bg-gray-200"
                    )}
                  />
                )}

                <motion.div
                  className={cn(
                    s.dot,
                    "rounded-full flex items-center justify-center shrink-0 ring-4 ring-white",
                    config.color
                  )}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.3,
                    delay: i * 0.08,
                    ease: "easeOut",
                  }}
                >
                  <Icon size={s.icon} className="text-white" strokeWidth={2.5} />
                </motion.div>

                {/* Right connector */}
                {!isLast && (
                  <div
                    className={cn(
                      "h-0.5 flex-1",
                      step.status === "completed"
                        ? "bg-success/40"
                        : "bg-gray-200"
                    )}
                  />
                )}
              </div>

              {/* Label */}
              <p
                className={cn(
                  "text-center font-medium leading-tight mt-1",
                  s.text,
                  step.status === "pending" || step.status === "waiting-review"
                    ? "text-muted-text"
                    : "text-ink"
                )}
              >
                {step.name}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
