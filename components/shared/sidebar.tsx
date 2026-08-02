"use client";

import { cn } from "@/lib/utils";
import type { Role } from "@/lib/mock-data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Users,
  UserCheck,
  BarChart3,
  Archive,
  Database,
  TrendingUp,
  Clock,
  PieChart,
  UserCog,
  Menu,
  X,
  GraduationCap,
} from "lucide-react";
import { useState } from "react";

interface MenuItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const menuConfig: Record<Role, MenuItem[]> = {
  mahasiswa: [
    { label: "Dashboard", href: "/mahasiswa/dashboard", icon: LayoutDashboard },
    { label: "Pengajuan Dosen", href: "/mahasiswa/pengajuan", icon: FileText },
    { label: "Bimbingan", href: "/mahasiswa/bimbingan", icon: BookOpen },
  ],
  dosen: [
    { label: "Dashboard", href: "/dosen/dashboard", icon: LayoutDashboard },
    { label: "Penerimaan", href: "/dosen/penerimaan", icon: UserCheck },
    { label: "Monitoring TA", href: "/dosen/monitoring", icon: BarChart3 },
  ],
  kaprodi: [
    { label: "Dashboard", href: "/kaprodi/dashboard", icon: LayoutDashboard },
    { label: "Progres", href: "/kaprodi/dashboard/progres", icon: TrendingUp },
    { label: "Keterlambatan", href: "/kaprodi/dashboard/keterlambatan", icon: Clock },
    { label: "Rata-rata", href: "/kaprodi/dashboard/rata-rata", icon: PieChart },
    { label: "Beban Dosen", href: "/kaprodi/dashboard/beban-dosen", icon: UserCog },
  ],
  admin: [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Manajemen Data", href: "/admin/manajemen", icon: Database },
    { label: "Arsip Mahasiswa", href: "/admin/arsip", icon: Archive },
  ],
};

const roleLabels: Record<Role, string> = {
  mahasiswa: "Mahasiswa",
  dosen: "Dosen Pembimbing",
  kaprodi: "Kaprodi",
  admin: "Admin",
};

interface SidebarProps {
  role: Role;
  className?: string;
}

export function Sidebar({ role, className }: SidebarProps) {
  const pathname = usePathname();
  const items = menuConfig[role];
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/10">
        <Link href={`/${role}/dashboard`} className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-tight">
              SIMONTA
            </h1>
            <p className="text-[10px] text-white/50 uppercase tracking-widest font-data">
              Monitoring TA
            </p>
          </div>
        </Link>
      </div>

      {/* Role indicator */}
      <div className="px-6 py-3">
        <p className="text-[10px] text-white/40 uppercase tracking-widest font-data">
          Panel
        </p>
        <p className="text-sm font-medium text-white/80 mt-0.5">
          {roleLabels[role]}
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2">
        <ul className="space-y-1">
          {items.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== `/${role}/dashboard` &&
                pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors relative",
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-gold rounded-r-full"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                  <Icon className="w-[18px] h-[18px] shrink-0" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-white/10">
        <p className="text-[10px] text-white/30 font-data">
          SIMONTA v1.0 © 2026
        </p>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-lg bg-navy-900 text-white flex items-center justify-center shadow-lg"
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-screen w-64 bg-navy-900 flex flex-col z-40",
          "transition-transform duration-250 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          className
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
